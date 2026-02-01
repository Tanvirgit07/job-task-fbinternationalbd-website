"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  PlusCircle,
  Trash2,
  FileUp,
  X,
  Save,
} from "lucide-react";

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

function AddOrsForm() {
  const [formData, setFormData] = useState<OrsFormData>({
    vehicle: "",
    roadWorthinessScore: "",
    overallTrafficScore: "",
    actionRequired: "",
    documents: [{ ...initialDocument }],
  });

  const [errors, setErrors] = useState<Partial<OrsFormData>>({});

  // ────────────────────────────────────────────────
  //  Add / Remove document groups
  // ────────────────────────────────────────────────
  const addDocument = () => {
    setFormData((prev) => ({
      ...prev,
      documents: [...prev.documents, { ...initialDocument }],
    }));
  };

  const removeDocument = (index: number) => {
    if (formData.documents.length === 1) return; // at least one document required
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index),
    }));
  };

  // ────────────────────────────────────────────────
  //  Handle main fields
  // ────────────────────────────────────────────────
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // ────────────────────────────────────────────────
  //  Handle document field changes
  // ────────────────────────────────────────────────
  const handleDocumentChange = (
    index: number,
    field: "label" | "description",
    value: string
  ) => {
    setFormData((prev) => {
      const newDocs = [...prev.documents];
      newDocs[index] = { ...newDocs[index], [field]: value };
      return { ...prev, documents: newDocs };
    });
  };

  const handleFileChange = (index: number, files: FileList | null) => {
    if (!files) return;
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
        (_, i) => i !== fileIndex
      );
      return { ...prev, documents: newDocs };
    });
  };

  // ────────────────────────────────────────────────
  //  Simple validation + submit
  // ────────────────────────────────────────────────
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Partial<OrsFormData> = {};

    if (!formData.vehicle.trim()) newErrors.vehicle = "Vehicle name is required";
    if (!formData.roadWorthinessScore.trim())
      newErrors.roadWorthinessScore = "Road worthiness score is required";
    if (!formData.overallTrafficScore.trim())
      newErrors.overallTrafficScore = "Traffic grade is required";
    if (!formData.actionRequired.trim())
      newErrors.actionRequired = "Action required is required";

    formData.documents.forEach((doc,) => {
      if (!doc.label.trim()) {
        newErrors.documents = newErrors.documents || [];
        // You can improve error display later
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Here you would normally send data to API
    console.log("Submitting ORS:", formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="">
        <Card className="border-slate-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-t-xl">
            <CardTitle className="text-2xl">Create New ORS Report</CardTitle>
          </CardHeader>

          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* ─── Vehicle Info ─── */}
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
                  />
                  {errors.vehicle && (
                    <p className="text-red-600 text-sm">{errors.vehicle}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="roadWorthinessScore">
                    Road Worthiness Score (%) *
                  </Label>
                  <Input
                    id="roadWorthinessScore"
                    name="roadWorthinessScore"
                    value={formData.roadWorthinessScore}
                    onChange={handleChange}
                    placeholder="e.g. 78%"
                    className={errors.roadWorthinessScore ? "border-red-500" : ""}
                  />
                  {errors.roadWorthinessScore && (
                    <p className="text-red-600 text-sm">
                      {errors.roadWorthinessScore}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="overallTrafficScore">Traffic Grade *</Label>
                  <Input
                    id="overallTrafficScore"
                    name="overallTrafficScore"
                    value={formData.overallTrafficScore}
                    onChange={handleChange}
                    placeholder="e.g. B / A / C"
                    className={errors.overallTrafficScore ? "border-red-500" : ""}
                  />
                  {errors.overallTrafficScore && (
                    <p className="text-red-600 text-sm">
                      {errors.overallTrafficScore}
                    </p>
                  )}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="actionRequired">Action Required *</Label>
                  <Textarea
                    id="actionRequired"
                    name="actionRequired"
                    value={formData.actionRequired}
                    onChange={handleChange}
                    placeholder="e.g. Replace worn brake pads"
                    rows={2}
                    className={errors.actionRequired ? "border-red-500" : ""}
                  />
                  {errors.actionRequired && (
                    <p className="text-red-600 text-sm">
                      {errors.actionRequired}
                    </p>
                  )}
                </div>
              </div>

              {/* ─── Documents Section ─── */}
              <div className="space-y-6 pt-6 border-t">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-slate-800">
                    Inspection Documents
                  </h3>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addDocument}
                    className="gap-2"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Add Document
                  </Button>
                </div>

                {formData.documents.map((doc, index) => (
                  <Card key={index} className="border-slate-200 bg-slate-50/40">
                    <CardContent className="p-5 relative">
                      {formData.documents.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute top-3 right-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => removeDocument(index)}
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                        <div className="space-y-2">
                          <Label>Document Title / Label</Label>
                          <Input
                            value={doc.label}
                            onChange={(e) =>
                              handleDocumentChange(index, "label", e.target.value)
                            }
                            placeholder="e.g. Brake Inspection"
                          />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label>Findings / Description</Label>
                          <Textarea
                            value={doc.description}
                            onChange={(e) =>
                              handleDocumentChange(
                                index,
                                "description",
                                e.target.value
                              )
                            }
                            placeholder="Detailed findings..."
                            rows={3}
                          />
                        </div>
                      </div>

                      {/* File Upload */}
                      <div className="space-y-3">
                        <Label>Attachments</Label>

                        <div className="flex items-center gap-3">
                          <label className="cursor-pointer">
                            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition">
                              <FileUp className="h-4 w-4 text-blue-600" />
                              <span className="text-sm">Upload files</span>
                            </div>
                            <input
                              type="file"
                              multiple
                              className="hidden"
                              onChange={(e) =>
                                handleFileChange(index, e.target.files)
                              }
                            />
                          </label>

                          <span className="text-xs text-slate-500">
                            PDF, JPG, PNG, ZIP allowed
                          </span>
                        </div>

                        {doc.attachments.length > 0 && (
                          <div className="mt-3 space-y-2">
                            <p className="text-sm font-medium text-slate-700">
                              Uploaded files:
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {doc.attachments.map((file, fileIdx) => (
                                <Badge
                                  key={fileIdx}
                                  variant="secondary"
                                  className="flex items-center gap-1 pl-3 pr-2 py-1.5 bg-white border"
                                >
                                  {file.name}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeAttachment(index, fileIdx)
                                    }
                                    className="ml-1 text-red-600 hover:text-red-800"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Submit */}
              <div className="flex justify-end pt-6 border-t">
                <Button
                  type="submit"
                  size="lg"
                  className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 min-w-[180px]"
                >
                  <Save className="h-5 w-5" />
                  Save ORS Report
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AddOrsForm;