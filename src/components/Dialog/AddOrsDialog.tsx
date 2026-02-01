"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { PlusCircle, Trash2, FileUp, X, Save } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";

interface DocumentItem {
  label: string;
  description: string;
  attachments: File[];
}

interface OrsFormData {
  vehicle: string;
  roadWorthinessScore: string;
  overallTrafficScore: string;
  actionRequired: string;
  documents: DocumentItem[];
}

const initialDocument: DocumentItem = {
  label: "",
  description: "",
  attachments: [],
};

export default function AddOrsForm() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<OrsFormData>({
    vehicle: "",
    roadWorthinessScore: "",
    overallTrafficScore: "",
    actionRequired: "",
    documents: [{ ...initialDocument }],
  });

  const [errors, setErrors] = useState<Partial<Record<keyof OrsFormData | "documents", string | string[]>>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  const createOrsMutation = useMutation({
    mutationFn: async () => {
      const payload = new FormData();

      // Text fields
      payload.append("vehicle", formData.vehicle.trim());
      payload.append("roadWorthinessScore", formData.roadWorthinessScore.trim());
      payload.append("overallTrafficScore", formData.overallTrafficScore.trim());
      payload.append("actionRequired", formData.actionRequired.trim());

    const docsMetadata = formData.documents.map((doc) => ({
  label: doc.label.trim(),
  description: doc.description.trim(),
}));
payload.append("documents", JSON.stringify(docsMetadata));

// ← Changed: all files use the SAME field name "attachments"
formData.documents.forEach((doc) => {
  doc.attachments.forEach((file) => {
    payload.append("attachments", file);           // ← important change
  });
});

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_API_URL}/ors/create-ors-report`, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed with status ${response.status}`);
      }

      return response.json();
    },

    onSuccess: (data) => {
      console.log("✅ ORS Report Created Successfully:", data);
      alert("ORS report created successfully! 🎉");
      setOpen(false);
    },

    onError: (err: Error) => {
      console.error("❌ ORS Creation Error:", err);
      setServerError(err.message || "Something went wrong. Please try again.");
    },
  });

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      setFormData({
        vehicle: "",
        roadWorthinessScore: "",
        overallTrafficScore: "",
        actionRequired: "",
        documents: [{ ...initialDocument }],
      });
      setErrors({});
      setServerError(null);
    }
  };

  const addDocument = () => {
    setFormData((prev) => ({
      ...prev,
      documents: [...prev.documents, { ...initialDocument }],
    }));
  };

  const removeDocument = (index: number) => {
    if (formData.documents.length <= 1) return;
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index),
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleDocumentChange = (
    index: number,
    field: "label" | "description",
    value: string,
  ) => {
    setFormData((prev) => {
      const newDocs = [...prev.documents];
      newDocs[index] = { ...newDocs[index], [field]: value };
      return { ...prev, documents: newDocs };
    });

    // Clear document label error
    if (field === "label" && Array.isArray(errors.documents)) {
      const newDocErrors = [...(errors.documents || [])];
      newDocErrors[index] = undefined;
      setErrors((prev) => ({ ...prev, documents: newDocErrors }));
    }
  };

  const handleFileChange = (index: number, files: FileList | null) => {
    if (!files?.length) return;
    setFormData((prev) => {
      const newDocs = [...prev.documents];
      newDocs[index] = {
        ...newDocs[index],
        attachments: [...newDocs[index].attachments, ...Array.from(files)],
      };
      return { ...prev, documents: newDocs };
    });
  };

  const removeAttachment = (docIndex: number, fileIndex: number) => {
    setFormData((prev) => {
      const newDocs = [...prev.documents];
      newDocs[docIndex].attachments = newDocs[docIndex].attachments.filter(
        (_, i) => i !== fileIndex,
      );
      return { ...prev, documents: newDocs };
    });
  };

  const validateForm = () => {
    const newErrors: Partial<Record<keyof OrsFormData | "documents", string | string[]>> = {};

    if (!formData.vehicle.trim()) newErrors.vehicle = "Vehicle is required";
    if (!formData.roadWorthinessScore.trim()) newErrors.roadWorthinessScore = "Score is required";
    if (!formData.overallTrafficScore.trim()) newErrors.overallTrafficScore = "Grade is required";
    if (!formData.actionRequired.trim()) newErrors.actionRequired = "Action is required";

    const docErrors: string[] = [];
    formData.documents.forEach((doc, idx) => {
      if (!doc.label.trim()) {
        docErrors[idx] = "Document label is required";
      }
    });

    if (docErrors.length > 0) newErrors.documents = docErrors;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateForm()) return;

    createOrsMutation.mutate();
  };

  const getFilePreviewUrl = (file: File) => {
    return file.type.startsWith("image/") ? URL.createObjectURL(file) : null;
  };

  const isSubmitting = createOrsMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
          <PlusCircle className="h-5 w-5" />
          Create ORS
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <form onSubmit={handleSubmit} noValidate>
          <DialogHeader className="px-6 pt-6 pb-4 border-b">
            <DialogTitle className="text-2xl">Create New ORS Report</DialogTitle>
            <DialogDescription>
              Fill in vehicle details and add inspection documents.
            </DialogDescription>
          </DialogHeader>

          <div className="px-6 py-6 space-y-8">
            {serverError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {serverError}
              </div>
            )}

            {/* Vehicle Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle Name / Number *</Label>
                <Input
                  id="vehicle"
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleChange}
                  placeholder="e.g. Truck-12"
                  className={errors.vehicle ? "border-red-500" : ""}
                  disabled={isSubmitting}
                />
                {errors.vehicle && <p className="text-red-600 text-sm mt-1">{errors.vehicle}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="roadWorthinessScore">Road Worthiness Score (%)</Label>
                <Input
                  id="roadWorthinessScore"
                  name="roadWorthinessScore"
                  value={formData.roadWorthinessScore}
                  onChange={handleChange}
                  placeholder="e.g. 78"
                  className={errors.roadWorthinessScore ? "border-red-500" : ""}
                  disabled={isSubmitting}
                />
                {errors.roadWorthinessScore && (
                  <p className="text-red-600 text-sm mt-1">{errors.roadWorthinessScore}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="overallTrafficScore">Traffic Grade</Label>
                <Input
                  id="overallTrafficScore"
                  name="overallTrafficScore"
                  value={formData.overallTrafficScore}
                  onChange={handleChange}
                  placeholder="e.g. A / B / C"
                  className={errors.overallTrafficScore ? "border-red-500" : ""}
                  disabled={isSubmitting}
                />
                {errors.overallTrafficScore && (
                  <p className="text-red-600 text-sm mt-1">{errors.overallTrafficScore}</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="actionRequired">Action Required</Label>
                <Textarea
                  id="actionRequired"
                  name="actionRequired"
                  value={formData.actionRequired}
                  onChange={handleChange}
                  placeholder="e.g. Replace worn brake pads..."
                  rows={2}
                  className={errors.actionRequired ? "border-red-500" : ""}
                  disabled={isSubmitting}
                />
                {errors.actionRequired && (
                  <p className="text-red-600 text-sm mt-1">{errors.actionRequired}</p>
                )}
              </div>
            </div>

            {/* Documents Section */}
            <div className="space-y-6 pt-6 border-t">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-slate-800">Inspection Documents</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addDocument}
                  disabled={isSubmitting}
                >
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Add Document
                </Button>
              </div>

              {formData.documents.map((doc, index) => (
                <Card key={index} className="relative border-slate-200 bg-slate-50/60">
                  <CardContent className="p-5">
                    {formData.documents.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute top-3 right-3 text-red-600 hover:text-red-700"
                        onClick={() => removeDocument(index)}
                        disabled={isSubmitting}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-2">
                        <Label>Document Title / Label *</Label>
                        <Input
                          value={doc.label}
                          onChange={(e) => handleDocumentChange(index, "label", e.target.value)}
                          placeholder="e.g. Brake Inspection"
                          className={Array.isArray(errors.documents) && errors.documents[index] ? "border-red-500" : ""}
                          disabled={isSubmitting}
                        />
                        {Array.isArray(errors.documents) && errors.documents[index] && (
                          <p className="text-red-600 text-sm mt-1">{errors.documents[index]}</p>
                        )}
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label>Findings / Remarks</Label>
                        <Textarea
                          value={doc.description}
                          onChange={(e) => handleDocumentChange(index, "description", e.target.value)}
                          placeholder="Detailed observations..."
                          rows={3}
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    {/* Attachments */}
                    <div className="space-y-3">
                      <Label>Attachments</Label>
                      <div className="flex items-center gap-3">
                        <label className="cursor-pointer">
                          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-md hover:bg-slate-50 text-sm">
                            <FileUp className="h-4 w-4 text-blue-600" />
                            Upload files
                          </div>
                          <input
                            type="file"
                            multiple
                            accept="image/jpeg,image/png,application/pdf,.zip"
                            className="hidden"
                            onChange={(e) => handleFileChange(index, e.target.files)}
                            disabled={isSubmitting}
                          />
                        </label>
                        <span className="text-xs text-slate-500">JPG, PNG, PDF, ZIP • max 10MB/file</span>
                      </div>

                      {doc.attachments.length > 0 && (
                        <div className="mt-4">
                          <p className="text-sm font-medium text-slate-700 mb-3">Uploaded files</p>
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {doc.attachments.map((file, fileIdx) => {
                              const preview = getFilePreviewUrl(file);
                              const isImage = file.type.startsWith("image/");

                              return (
                                <div key={fileIdx} className="relative group">
                                  <div className="h-28 border rounded overflow-hidden bg-white shadow-sm flex items-center justify-center">
                                    {isImage && preview ? (
                                      <Image
                                        src={preview}
                                        alt={file.name}
                                        width={160}
                                        height={112}
                                        className="object-cover w-full h-full"
                                      />
                                    ) : (
                                      <div className="text-center p-3">
                                        <FileUp className="h-8 w-8 mx-auto text-slate-400" />
                                        <p className="text-xs text-slate-500 mt-2 truncate w-32">
                                          {file.name}
                                        </p>
                                      </div>
                                    )}
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => removeAttachment(index, fileIdx)}
                                    className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1.5 shadow opacity-0 group-hover:opacity-100 transition"
                                    disabled={isSubmitting}
                                  >
                                    <X className="h-4 w-4" />
                                  </button>

                                  <p className="text-xs text-center mt-1.5 text-slate-600 truncate">
                                    {file.name}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <DialogFooter className="px-6 py-4 border-t bg-slate-50/80 flex justify-end gap-4">
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={isSubmitting}>
                Cancel
              </Button>
            </DialogClose>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-w-[160px] gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800"
            >
              <Save className="h-4 w-4" />
              {isSubmitting ? "Saving..." : "Save Report"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}