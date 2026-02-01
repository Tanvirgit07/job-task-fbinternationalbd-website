"use client"
import { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Eye, Edit, Trash2, AlertCircle, CheckCircle, Search } from 'lucide-react';
import AddOrsForm from '@/components/Dialog/AddOrsDialog';

const ITEMS_PER_PAGE = 5;

const OrsReportsList = () => {
  const dummyData = [
    // Your existing 5 items...
    {
      _id: "VEH001",
      vehicle: "Truck-12",
      roadWorthinessScore: "78%",
      overallTrafficScore: "B",
      actionRequired: "Replace worn brake pads",
      documents: [
        {
          textDoc: [
            { label: "Brake Inspection", description: "Brake pads worn 60%" }
          ],
          attachments: ["brake_report_1.pdf", "brake_photo_1.jpg"]
        }
      ]
    },
    {
      _id: "VEH002",
      vehicle: "Van-08",
      roadWorthinessScore: "92%",
      overallTrafficScore: "A",
      actionRequired: "None",
      documents: [
        {
          textDoc: [
            { label: "Engine Check", description: "All systems normal" }
          ],
          attachments: ["engine_report.pdf"]
        }
      ]
    },
    {
      _id: "VEH003",
      vehicle: "Bus-15",
      roadWorthinessScore: "65%",
      overallTrafficScore: "C",
      actionRequired: "Replace tires and check suspension",
      documents: [
        {
          textDoc: [
            { label: "Tire Inspection", description: "Tires worn 70%" },
            { label: "Suspension Check", description: "Minor issues detected" }
          ],
          attachments: ["tire_report.pdf", "suspension_report.pdf", "photos.zip"]
        }
      ]
    },
    {
      _id: "VEH004",
      vehicle: "Truck-20",
      roadWorthinessScore: "85%",
      overallTrafficScore: "A",
      actionRequired: "Schedule oil change",
      documents: [
        {
          textDoc: [
            { label: "Oil Check", description: "Oil change due in 500km" }
          ],
          attachments: ["maintenance_log.pdf"]
        }
      ]
    },
    {
      _id: "VEH005",
      vehicle: "Car-03",
      roadWorthinessScore: "58%",
      overallTrafficScore: "D",
      actionRequired: "Major brake system overhaul required",
      documents: [
        {
          textDoc: [
            { label: "Brake System", description: "Critical wear detected" },
            { label: "Safety Warning", description: "Immediate action required" }
          ],
          attachments: ["brake_critical.pdf", "safety_notice.pdf"]
        }
      ]
    },
    // Add more dummy data to test pagination properly
    { _id: "VEH006", vehicle: "Pickup-45", roadWorthinessScore: "88%", overallTrafficScore: "A", actionRequired: "None", documents: [] },
    { _id: "VEH007", vehicle: "Bus-22", roadWorthinessScore: "71%", overallTrafficScore: "B", actionRequired: "Check alignment", documents: [] },
    { _id: "VEH008", vehicle: "Truck-33", roadWorthinessScore: "55%", overallTrafficScore: "D", actionRequired: "Engine overhaul", documents: [] },
    { _id: "VEH009", vehicle: "Van-19", roadWorthinessScore: "94%", overallTrafficScore: "A", actionRequired: "None", documents: [] },
    { _id: "VEH010", vehicle: "Car-77", roadWorthinessScore: "82%", overallTrafficScore: "A", actionRequired: "None", documents: [] },
    { _id: "VEH011", vehicle: "Truck-88", roadWorthinessScore: "68%", overallTrafficScore: "C", actionRequired: "Replace filters", documents: [] },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = dummyData.filter(item =>
    item.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.actionRequired.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedData = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // ────────────────────────────────────────────────
  //  Better pagination rendering logic
  // ────────────────────────────────────────────────
  const getPageNumbers = () => {
    const maxPagesToShow = 7;
    const half = Math.floor(maxPagesToShow / 2);

    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, currentPage + half);

    // Adjust if near edges
    if (end - start + 1 < maxPagesToShow) {
      if (start === 1) {
        end = Math.min(totalPages, start + maxPagesToShow - 1);
      } else {
        start = Math.max(1, end - maxPagesToShow + 1);
      }
    }

    const pages: (number | 'ellipsis')[] = [];
    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('ellipsis');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('ellipsis');
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  const handleDelete = (id: string) => {
    alert(`Delete vehicle ${id} - implement real delete logic here`);
  };

  const handleEdit = (id: string) => {
    alert(`Edit vehicle ${id} - implement edit functionality`);
  };

  // Your badge color functions remain the same
  const getScoreBadgeColor = (score: string) => {
    const numScore = parseInt(score);
    if (numScore >= 80) return "bg-green-600 hover:bg-green-700";
    if (numScore >= 60) return "bg-yellow-600 hover:bg-yellow-700";
    return "bg-red-600 hover:bg-red-700";
  };

  const getGradeBadgeColor = (grade: string) => {
    if (grade === 'A') return "bg-green-600 hover:bg-green-700";
    if (grade === 'B') return "bg-blue-600 hover:bg-blue-700";
    if (grade === 'C') return "bg-yellow-600 hover:bg-yellow-700";
    return "bg-red-600 hover:bg-red-700";
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
  <div>
    <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
      Vehicle Inspection Dashboard
    </h1>
    <p className="text-slate-600">Monitor vehicle status and maintenance requirements</p>
  </div>

  <AddOrsForm />
</div>

        {/* Search + count */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search vehicle, ID or action..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <div className="text-sm text-slate-600">
            Showing {paginatedData.length} of {filteredData.length} vehicles
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-slate-800 to-slate-900">
                  <TableHead className="text-white font-semibold">ID</TableHead>
                  <TableHead className="text-white font-semibold">Vehicle</TableHead>
                  <TableHead className="text-white font-semibold">Road Score</TableHead>
                  <TableHead className="text-white font-semibold">Grade</TableHead>
                  <TableHead className="text-white font-semibold">Action Required</TableHead>
                  <TableHead className="text-white font-semibold text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((vehicle) => (
                  <TableRow key={vehicle._id} className="hover:bg-slate-50/80 transition-colors">
                    {/* ... your existing table cells ... */}
                    <TableCell className="font-medium text-slate-900">{vehicle._id}</TableCell>
                    <TableCell className="font-semibold text-slate-800">{vehicle.vehicle}</TableCell>
                    <TableCell>
                      <Badge className={`${getScoreBadgeColor(vehicle.roadWorthinessScore)} text-white px-3 py-1 font-medium`}>
                        {vehicle.roadWorthinessScore}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${getGradeBadgeColor(vehicle.overallTrafficScore)} text-white px-3 py-1 font-medium`}>
                        {vehicle.overallTrafficScore}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {vehicle.actionRequired.toLowerCase() === 'none' ? (
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-orange-600 flex-shrink-0" />
                        )}
                        <span className="text-slate-700 text-sm line-clamp-1">
                          {vehicle.actionRequired}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2 flex-wrap">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="border-blue-200 hover:bg-blue-50">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </DialogTrigger>
                          {/* ... your existing DialogContent remains the same ... */}
                          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                            {/* your dialog content */}
                          </DialogContent>
                        </Dialog>

                        <Button
                          variant="outline"
                          size="sm"
                          className="border-amber-200 hover:bg-amber-50 text-amber-700"
                          onClick={() => handleEdit(vehicle._id)}
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          className="border-red-200 hover:bg-red-50 text-red-700"
                          onClick={() => handleDelete(vehicle._id)}
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* ─── Improved Pagination ─── */}
          {totalPages > 1 && (
            <div className="p-4 border-t">
              <Pagination>
                <PaginationContent className="flex-wrap justify-center gap-1">
                  <PaginationItem>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(1)}
                      className="hidden sm:flex"
                    >
                      First
                    </Button>
                  </PaginationItem>

                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>

                  {pageNumbers.map((page, idx) => (
                    <PaginationItem key={`${page}-${idx}`}>
                      {page === 'ellipsis' ? (
                        <PaginationEllipsis />
                      ) : (
                        <PaginationLink
                          isActive={page === currentPage}
                          onClick={() => setCurrentPage(Number(page))}
                        >
                          {page}
                        </PaginationLink>
                      )}
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>

                  <PaginationItem>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(totalPages)}
                      className="hidden sm:flex"
                    >
                      Last
                    </Button>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrsReportsList;