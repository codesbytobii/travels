import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { toast } from "react-toastify";
import CustomTable from "@/components/components/table/CustomTable";
import Modal from "@/components/components/modal/Modal";
import { useNavigate } from "react-router-dom";


interface Flight {
  id: number;
  reference: string;
  flightNumber: string;
  associated_records?: {
    pnr: string;
    id: string;
  };
  Itinerary?: [
    {
      id: any;
      segments: [
        {
          departure: {
            at: any;
          };
        }
      ];
    }
  ];
  arrival: string;
  departureTime: string;
  arrivalTime: string;
  airline: string;
  ticket_status: string;
}

interface ErrorResponseData {
  message?: string;
}

const FlightData: React.FC = () => {
  // const [markups, setMarkups] = useState<Markup[]>([]);
  const [flights, setFlights] = useState<Flight[]>([]);
  // const [loadingMarkups, setLoadingMarkups] = useState(false);
  const [loadingFlights, setLoadingFlights] = useState(false);
  // const [modalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);


    const navigate = useNavigate();


  const itemsPerPage = 10;

  // const toggleModal = () => setModalOpen(!modalOpen);

  const getToken = (): string | null => {
    return localStorage.getItem("userToken");
  };

  const fetchFlights = async () => {
    const token = getToken();
    if (!token) {
      toast.error("User token is missing. Please log in.");
      return;
    }

    setLoadingFlights(true);

    try {
      const response = await axios.get(`${window.APP_CONFIG.API_URL}/get/flights/booked`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const flightsData = response.data?.data || [];
      // console.log(flightsData)
      setFlights(flightsData);
    } catch (error) {
      const err = error as AxiosError<ErrorResponseData>;
      toast.error(err.response?.data?.message || "Failed to fetch flights.");
    } finally {
      setLoadingFlights(false);
    }
  };

  useEffect(() => {
    // fetchMarkups();
    fetchFlights();
  }, []);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleEdit = (flight: Flight) => {
    setSelectedFlight(flight);
    setModalOpen(true);
  };

  const [confirmLoading, setConfirmLoading] = useState(false);

  const confirmIssueTicket = async () => {
    setConfirmLoading(true);
    if (!selectedFlight) return;
  
    const token = getToken();
    if (!token) {
      toast.error("User token is missing. Please log in.");
      return;
    }
  
    try {
      const response = await axios.post(
        `${window.APP_CONFIG.API_URL}/flight/ticket`,
        { reference: selectedFlight.reference },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
  
      toast.success(`Ticket issued successfully for flight ${response.data.reference}`);
      // console.log("Ticket issued:", response.data);
      setModalOpen(false);
      setSelectedFlight(null);
    } catch (error) {
      const err = error as AxiosError<ErrorResponseData>;
      toast.error(err.response?.data?.message || "Failed to issue ticket.");
      console.error("Error issuing ticket:", error);
    }
  };
  
  

  const paginatedFlights = flights.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(flights.length / itemsPerPage);

  const flightColumns = [
    { header: "Reference", accessor: "reference" },
    {
      header: "PNR",
      accessor: "associated_records",
      Cell: ({ row }: { row: { original: Flight } }) => {
        const associatedRecords = row.original.associated_records;
        return associatedRecords && associatedRecords[0]?.pnr
          ? associatedRecords[0].pnr
          : "N/A";
      },
    },
    { header: "Status", accessor: "ticket_status" },
    {
      header: "Edit",
      accessor: "edit",
      Cell: ({ row }: { row: { original: Flight } }) => {
        // Debugging to log ticket_status
        // console.log("Ticket Status:", row.original.ticket_status);
  
        const isDisabled = row.original.ticket_status.toLowerCase() === "done";
        return isDisabled ? (
          <span className="text-gray-500">Ticketed</span>
        ) : (
          <button
            onClick={() => !isDisabled && handleEdit(row.original)}
            disabled={isDisabled}
            style={{
              color: isDisabled ? "gray" : "white",
              cursor: isDisabled ? "not-allowed" : "pointer",
              backgroundColor: isDisabled ? "#e0e0e0" : "#007bff",
              border: "none",
              borderRadius: "4px",
              padding: "8px 16px",
              fontSize: "14px",
              fontWeight: "bold",
              transition: "background-color 0.3s, transform 0.2s",
              boxShadow: isDisabled ? "none" : "0px 4px 6px rgba(0, 0, 0, 0.1)",
            }}
            >
              Mark As Ticketed
            </button>

        );
      },
    },
  ];
  

  return (
    <div className="flex flex-col">

      <div className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Booked Flights</h2>
        <CustomTable
          data={paginatedFlights}
          columns={flightColumns}
          isLoading={loadingFlights}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      </div>

      {modalOpen && (
        <Modal isOpen={modalOpen} onClose={() => navigate("")}>
            <div className="modal">
    <div className="modal-content">
      <p>Are you sure you want to issue a ticket for flight {selectedFlight?.reference}?</p>
      <div className="modal-actions">
        <button onClick={confirmIssueTicket} className="bg-primaryGreen text-white w-full rounded py-2 m-2">
          {confirmLoading ? "Confirming" : "Confirm"}
        </button>
        <button onClick={() => setModalOpen(false)} className="bg-primaryRed text-white w-full rounded py-2 m-2">
          Cancel
        </button>
      </div>
    </div>
  </div>
        </Modal> 
  
)}

    </div>
  );
};

export default FlightData;



