import { IOrder } from "@/app/types";
import { getCookies } from "../../../lib/server-cookies";
import { BASE_API_URL } from "@/global";
import { get } from "../../../lib/api-bridge";
import { AlertInfo } from "@/components/alert";
import Search from "@/app/manager/menu/search";
// import EditOrder from "./editOrder";
// import DeleteOrder from "./deleteOrder";

// const getOrder = async (search: string): Promise<IOrder[]> => {
//     try {
//         const TOKEN = await getCookies("token")
//         const url = ${BASE_API_URL}/menu?search=${search}
//         const { data } = await get(url, TOKEN)
//         let result: IOrder[] = []
//         if (data?.status) result = [...data.data]
//         return result
//     } catch (error) {
//         console.log(error)
//         return []
//     }
// }

const getOrder = async (search: string): Promise<IOrder[]> => {
  try {
    const TOKEN = await getCookies("token"); // tanpa await
    const url = `${BASE_API_URL}/order?search=${search}`;
    const { data } = await get(url, TOKEN); // langsung passing token
    let result: IOrder[] = []
    
    // Pastikan parsing sesuai response
    if (data?.status) result = [...data.data]
    return result
  } catch (error) {
    console.error(error);
    return [];
  }
};

const OrderPage = async ({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) => {
  const search = searchParams.search ? searchParams.search.toString() : '';
  const order: IOrder[] = await getOrder(search);

  const category = (cat: string): React.ReactNode => {
    switch (cat) {
      case "NEW":
        return (
          <span className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">
            New
          </span>
        );
      case "PAID":
        return (
          <span className="bg-indigo-100 text-indigo-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-indigo-900 dark:text-indigo-300">
            Paid
          </span>
        );
      default:
        return (
          <span className="bg-purple-100 text-purple-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-purple-900 dark:text-purple-300">
            Done
          </span>
        );
    }
  };

  return (
    <div>
      <div className="mt-2 bg-white rounded-lg p-3 border-t-4 border-t-primary font-Poppins shadow-md text-slate-700">
        <h4 className="text-2xl mb-2 text-oren">Transaction List</h4>
        <p className="text-sm text-secondary mb-4">
          This page displays transaction list, allowing menus to view details, search, and manage menu items by adding, editing, or deleting them.
        </p>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center w-full max-w-md flex-grow">
            <Search url={`/cashier/order`} search={search} />
          </div>
          <div className="ml-4"></div>
        </div>
        {order.length === 0 ? (
          <AlertInfo title="informasi">No data Available</AlertInfo>
        ) : (
          <div className="m-2">
            {order.map((data, index) => (
              <div key={`keyPrestasi${index}`} className="flex flex-wrap shadow m-2">
                <div className="w-full md:w-2/12 p-2">
                  <small className="text-sm font-bold text-black text-primary">Name</small>
                  <br />
                  {data.customer}
                </div>
                <div className="w-full md:w-2/12 p-2">
                  <small className="text-sm font-bold text-black text-primary">Table Number</small>
                  <br />
                  {data.table_number}
                </div>
                <div className="w-full md:w-2/12 p-2">
                  <small className="text-sm font-bold text-black text-primary">Payment Method</small>
                  <br />
                  {data.payment_method}
                </div>
                <div className="w-full md:w-1/12 p-2">
                  <small className="text-sm font-bold text-black text-primary">Total Price</small>
                  <br />
                  {data.total_price}
                </div>
                <div className="w-full md:w-2/12 p-2 px-36">
                  <small className="text-sm font-bold text-black text-primay">Status</small>
                  <br />
                  {category(data.status)}
                </div>
                <div className="w-full md:w-1/12 p-2">
                  <small className="text-sm font-bold text-black text-primary">Action</small>
                  <br />
                  {/* <div className="flex gap-1">
                    <EditOrder selectedOrder={data} />
                    <DeleteOrder selectedOrder={data} />
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderPage;

// const TransaksiPage = () => {
//     return (
//       <div className="min-h-screen bg-[#FDFEFE] p-6 font-Poppins">
//         <h1 className="text-3xl font-semibold text-gray-800 mb-6">Transaksi</h1>
  
//         {/* Search and Filter Section */}
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex space-x-4">
//             <input
//               type="text"
//               placeholder="Search transactions..."
//               className="px-4 py-2 border rounded-lg shadow-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"/>
//             <select className="px-4 py-2 border rounded-lg shadow-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500">
//               <option value="">All Status</option>
//               <option value="completed">Completed</option>
//               <option value="pending">Pending</option>
//               <option value="canceled">Canceled</option>
//             </select>
//           </div>
//           <button className="bg-[#F1C40F] text-white px-6 py-3 rounded-lg shadow-md hover:bg-orange-600 transition-all">
//             Add Transaction
//           </button>
//         </div>
  
//         {/* Transaction Table */}
//         <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
//           <table className="min-w-full table-auto">
//             <thead className="bg-[#F1C40F] text-white">
//               <tr>
//                 <th className="px-6 py-4 text-left">Transaction ID</th>
//                 <th className="px-6 py-4 text-left">Customer Name</th>
//                 <th className="px-6 py-4 text-left">Amount</th>
//                 <th className="px-6 py-4 text-left">Status</th>
//                 <th className="px-6 py-4 text-left">Date</th>
//                 <th className="px-6 py-4 text-left">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {/* Example row 1 */}
//               <tr className="hover:bg-gray-50 text-slate-600">
//                 <td className="px-6 py-4">TX12345</td>
//                 <td className="px-6 py-4">Matt Helders</td>
//                 <td className="px-6 py-4">$25.00</td>
//                 <td className="px-6 py-4 text-green-500">Completed</td>
//                 <td className="px-6 py-4">01/20/2025</td>
//                 <td className="px-6 py-4 text-blue-500 cursor-pointer hover:text-blue-700">View</td>
//               </tr>
//               {/* Example row 2 */}
//               <tr className="hover:bg-gray-50 text-slate-600">
//                 <td className="px-6 py-4">TX12346</td>
//                 <td className="px-6 py-4">Miles Kane</td>
//                 <td className="px-6 py-4">$42.00</td>
//                 <td className="px-6 py-4 text-yellow-500">Pending</td>
//                 <td className="px-6 py-4">01/21/2025</td>
//                 <td className="px-6 py-4 text-blue-500 cursor-pointer hover:text-blue-700">View</td>
//               </tr>
//               {/* Example row 3 */}
//               <tr className="hover:bg-gray-50 text-slate-600">
//                 <td className="px-6 py-4">TX12347</td>
//                 <td className="px-6 py-4">Jamie Cook</td>
//                 <td className="px-6 py-4">$15.00</td>
//                 <td className="px-6 py-4 text-red-500">Canceled</td>
//                 <td className="px-6 py-4">01/22/2025</td>
//                 <td className="px-6 py-4 text-blue-500 cursor-pointer hover:text-blue-700">View</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
  
//         {/* Pagination Section */}
//         <div className="flex justify-between items-center mt-6">
//           <div className="text-sm text-gray-600">Showing 1 to 3 of 10 transactions</div>
//           <div className="flex space-x-2">
//             <button className="px-4 py-2 border rounded-lg text-gray-800 hover:bg-orange-50">Previous</button>
//             <button className="px-4 py-2 border rounded-lg text-gray-800 hover:bg-orange-50">Next</button>
//           </div>
//         </div>
//       </div>
//     );
//   };
  
//   export default TransaksiPage;

// const TransaksiPage = () => {
//     return (
//       <div className="min-h-screen bg-[#FDFEFE] p-6 font-Poppins">
//         <h1 className="text-3xl font-semibold text-gray-800 mb-6">Transaksi</h1>
  
//         {/* Search and Filter Section */}
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex space-x-4">
//             <input
//               type="text"
//               placeholder="Search transactions..."
//               className="px-4 py-2 border rounded-lg shadow-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"/>
//             <select className="px-4 py-2 border rounded-lg shadow-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500">
//               <option value="">All Status</option>
//               <option value="completed">Completed</option>
//               <option value="pending">Pending</option>
//               <option value="canceled">Canceled</option>
//             </select>
//           </div>
//           <button className="bg-[#F1C40F] text-white px-6 py-3 rounded-lg shadow-md hover:bg-orange-600 transition-all">
//             Add Transaction
//           </button>
//         </div>
  
//         {/* Transaction Table */}
//         <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
//           <table className="min-w-full table-auto">
//             <thead className="bg-[#F1C40F] text-white">
//               <tr>
//                 <th className="px-6 py-4 text-left">Transaction ID</th>
//                 <th className="px-6 py-4 text-left">Customer Name</th>
//                 <th className="px-6 py-4 text-left">Amount</th>
//                 <th className="px-6 py-4 text-left">Status</th>
//                 <th className="px-6 py-4 text-left">Date</th>
//                 <th className="px-6 py-4 text-left">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {/* Example row 1 */}
//               <tr className="hover:bg-gray-50 text-slate-600">
//                 <td className="px-6 py-4">TX12345</td>
//                 <td className="px-6 py-4">Matt Helders</td>
//                 <td className="px-6 py-4">$25.00</td>
//                 <td className="px-6 py-4 text-green-500">Completed</td>
//                 <td className="px-6 py-4">01/20/2025</td>
//                 <td className="px-6 py-4 text-blue-500 cursor-pointer hover:text-blue-700">View</td>
//               </tr>
//               {/* Example row 2 */}
//               <tr className="hover:bg-gray-50 text-slate-600">
//                 <td className="px-6 py-4">TX12346</td>
//                 <td className="px-6 py-4">Miles Kane</td>
//                 <td className="px-6 py-4">$42.00</td>
//                 <td className="px-6 py-4 text-yellow-500">Pending</td>
//                 <td className="px-6 py-4">01/21/2025</td>
//                 <td className="px-6 py-4 text-blue-500 cursor-pointer hover:text-blue-700">View</td>
//               </tr>
//               {/* Example row 3 */}
//               <tr className="hover:bg-gray-50 text-slate-600">
//                 <td className="px-6 py-4">TX12347</td>
//                 <td className="px-6 py-4">Jamie Cook</td>
//                 <td className="px-6 py-4">$15.00</td>
//                 <td className="px-6 py-4 text-red-500">Canceled</td>
//                 <td className="px-6 py-4">01/22/2025</td>
//                 <td className="px-6 py-4 text-blue-500 cursor-pointer hover:text-blue-700">View</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
  
//         {/* Pagination Section */}
//         <div className="flex justify-between items-center mt-6">
//           <div className="text-sm text-gray-600">Showing 1 to 3 of 10 transactions</div>
//           <div className="flex space-x-2">
//             <button className="px-4 py-2 border rounded-lg text-gray-800 hover:bg-orange-50">Previous</button>
//             <button className="px-4 py-2 border rounded-lg text-gray-800 hover:bg-orange-50">Next</button>
//           </div>
//         </div>
//       </div>
//     );
//   };
  
//   export default TransaksiPage;