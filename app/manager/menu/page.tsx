import React from "react"
import Image from "next/image"
import { IMenu } from "@/app/types";
import { getCookies } from "@/lib/server-cookies";
import { BASE_API_URL, BASE_IMAGE_MENU } from "@/global";
import { get } from "@/lib/api-bridge";
import { AlertInfo } from "@/components/alert";
import Search from "./search";
import AddMenu from "./addMenu";
import EditMenu from "./editMenu";
import DeleteMenu from "./deleteMenu";

const getMenu = async (search: string): Promise<IMenu[]> => {
    try {
        const TOKEN = await getCookies("token")
        const url = `${BASE_API_URL}/menu?search=${search}`
        const { data } = await get(url, TOKEN)
        let result: IMenu[] = []
        if (data?.status) result = [...data.data]
        return result
    } catch (error) {
        console.log(error)
        return []
    }
 }

 const MenuPage = async ({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined }}) => {

    const search = searchParams.search ? searchParams.search.toString() : ``
    
    const menu: IMenu[] = await getMenu(search)
    
    const category = (cat: string): React.ReactNode => {
        if (cat === "FOOD") {
            return <span className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">
                Food
            </span>
        }
        if (cat === "SNACK") {
            return <span className="bg-indigo-100 text-indigo-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-indigo-900 dark:text-indigo-300">
                Snack
            </span>
        }
        return <span className="bg-purple-100 text-purple-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-purple-900 dark:text-purple-300">
            Drink
        </span>
    }
 
    return (
        <main className="flex bg-[#FDFEFE] h-screen">
            <div className="m-2 bg-white rounded-lg p-3 border-t-4 border-t-primary shadow-md w-full">
       <h4 className="text-xl font-bold mb-2">Menu Data</h4>
       <p className="text-sm text-secondary mb-4">
       This page displays menu data, allowing menus to view details, 
       search, and manage menu items by adding, editing, or deleting them.
       </p>
       <div className="flex justify-between items-center mb-4">
              {/* Search Bar */} 
              <div className="flex items-center w-full max-w-md flex-grow">
                     <Search url={`/manager/menu`} search={search} />
              </div>
              
              {/* Add Menu Button */}
              <div className="ml-4">
                <AddMenu/>
              </div>
       </div>
    
       {
    menu.length == 0 ?
        <AlertInfo title="informasi">
            No data Available
        </AlertInfo>
    :
    <>
        <div className="m-2">
            {menu.map((data, index) => (
                <div key={`keyPrestasi${index}`} className={`flex flex-wrap shadow m-2`}>
                    <div className="w-full md:w-1/12 p-2">
                        <small className="text-sm font-bold text-primary">Picture</small><br />
                        <Image width={40} height={40} src={`${BASE_IMAGE_MENU}/${data.picture}`} className="rounded-sm overflow-hidden" alt="preview" unoptimized />
                    </div>
                    <div className="w-full md:w-2/12 p-2">
                        <small className="text-sm font-bold text-primary">Name</small> <br />
                            {data.name}
                    </div>
                    <div className="w-full md:w-1/12 p-2">
                        <small className="text-sm font-bold text-primary">Price</small> <br />
                            {data.price}
                    </div>
                    <div className="w-full md:w-5/12 p-2">
                        <small className="text-sm font-bold text-primary">Description</small> <br />
                            {data.description}
                    </div>
                    <div className="w-full md:w-1/12 p-2">
                        <small className="text-sm font-bold text-primary">Category</small> <br />
                        {category(data.category)}
                    </div>
                    <div className="w-full md:w-2/12 p-2">
                        <small className="text-sm font-bold text-primary">Action</small><br />
                        <div className="flex gap-1">
                            <EditMenu selectedMenu={data}/>
                            <DeleteMenu selectedMenu={data}/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </>
}    
 </div>
    </main>
    )
}
       
 export default MenuPage





  {/* <div className="mx-auto px-4 py-8"> 
        {/* <div className="flex items-end">
                <img src='https://cdn.dribbble.com/users/5213583/screenshots/11638285/media/306d2102bd3fca20a799e22cb096483c.jpg?resize=1000x750&vertical=center' className='w-20 h-20 rounded-full m-4'/>
                <h1 className="text-2xl font-bold mb-6">SPESIAL</h1> 
        </div> */}
            {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"> */}

            {/* <div className="border rounded-lg shadow-md p-4">
                <Image src={american} alt="Nasi Uduk" className="w-full h-48 object-cover mb-4" />
                <h2 className="text-lg font-bold">American Burger</h2>
                <p className="text-red-600 font-bold">Rp17.273</p>
                <p className="text-gray-600">2 Burgers</p>
                <button className="bg-red-600 text-white py-2 px-4 rounded mt-4 w-full">Tambahkan</button>
            </div>

            <div className="border rounded-lg shadow-md p-4">
                <Image src={cheese} alt="Winger Bucket Fest 2" className="w-full h-48 object-cover mb-4" />
                <h2 className="text-lg font-bold">Cheese Burger</h2>
                <p className="text-red-600 font-bold">Rp109.091</p>
                <p className="text-gray-600">Burger</p>
                <button className="bg-red-600 text-white py-2 px-4 rounded mt-4 w-full">Tambahkan</button>
            </div>

            <div className="border rounded-lg shadow-md p-4">
                <Image src={burgersfriess} alt="Winger Bucket Fest 1" className="w-full h-48 object-cover mb-4" />
                <h2 className="text-lg font-bold">Winger Bucket</h2>
                <p className="text-red-600 font-bold">Rp60.000</p>
                <p className="text-gray-600">Burgers & Fries (2 Burgers + 2 fries)</p>
                <button className="bg-red-600 text-white py-2 px-4 rounded mt-4 w-full">Tambahkan</button>
            </div>

            <div className="border rounded-lg shadow-md p-4">
                <Image src={burgerssss} alt="KFC Attack Nasi Uduk" className="w-full h-48 object-cover mb-4" />
                <h2 className="text-lg font-bold">KFC Attack Nasi Uduk</h2>
                <p className="text-red-600 font-bold">Rp13.636</p>
                <p className="text-gray-600">Nasi Uduk + Softdrink Reguler</p>
                <button className="bg-red-600 text-white py-2 px-4 rounded mt-4 w-full">Tambahkan</button>
            </div>
        </div>
        </div>
    </div> */}