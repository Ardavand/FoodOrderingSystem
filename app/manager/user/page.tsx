import React from "react"
import { IUser } from "@/app/types";
import { getCookies } from "@/lib/server-cookies";
import { BASE_API_URL, BASE_IMAGE_PROFILE } from "@/global";
import { get } from "@/lib/api-bridge";
import { AlertInfo } from "@/components/alert";
import Image from "next/image"
import Search from "@/app/manager/menu/search";
import AddUser from "@/app/manager/user/addUser";
import EditUser from "./editUser";
import DeleteMenu from "../menu/deleteMenu";
import DeleteUser from "./deleteUser";

const getUser = async (search: string): Promise<IUser[]> => {
    try {
        const TOKEN = await getCookies("token")
        const url = `${BASE_API_URL}/user?search=${search}`
        const { data } = await get(url, TOKEN)
        let result: IUser[] = []
        if (data?.status) result = [...data.data]
        return result
    } catch (error) {
        console.log(error)
        return []
    }
 }
 

const UserPage = async ({ searchParams }: {searchParams: { [key: string] : string | string[] | undefined }}) => {

    const search = searchParams.search ? searchParams.search.toString() : ``

    const user: IUser[] = await getUser(search)

    const category = (cat: string): React.ReactNode => {
        if (cat === "MANAGER") {
            return <span className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">
                Manager
            </span>
        }
        if (cat === "CASHIER") {
            return <span className="bg-indigo-100 text-indigo-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full dark:bg-indigo-900 dark:text-indigo-300">
                Cashier
            </span>
        }
    }
 
    return (
       <main className="flex h-screen bg-[#FDFEFE] ">
           <div className="m-2 bg-white rounded-lg p-3 border-t-4 border-t-primary shadow-md w-full">
            <h4 className="text-xl font-bold mb-2">User List</h4>
                {/* <p className="text-sm text-secondary mb-4">
                    This page displays menu data, allowing menus to view details, 
                    search, and manage menu items by adding, editing, or deleting them.
                </p> */}

       <div className="flex justify-between items-center mb-4">
              {/* Search Bar */}
              <div className="flex items-center w-full max-w-md flex-grow">
                     <Search url={`/manager/user`} search={search} />
              </div>

              {/* Add User Button */}
              <div className="ml-4">
                <AddUser/>
              </div>
       </div>
       {
    user.length == 0 ?
        <AlertInfo title="informasi">
            No data Available
        </AlertInfo>
    :
    <>
        <div className="m-2">
            {user.map((data, index) => (
                <div key={`keyPrestasi${index}`} className={`flex flex-wrap shadow m-2`}>
                    <div className="w-full md:w-1/12 p-2">
                        <small className="text-sm font-bold text-primary">Picture</small><br />
                        <Image width={40} height={40} src={`${BASE_IMAGE_PROFILE}/${data.profile_picture}`} className="rounded-sm overflow-hidden" alt="preview" unoptimized />
                    </div>
                    <div className="w-full md:w-2/12 p-2">
                        <small className="text-sm font-bold text-primary">Name</small> <br />
                            {data.name}
                    </div>
                    <div className="w-full md:w-5/12 p-2">
                        <small className="text-sm font-bold text-primary">Email</small> <br />
                            {data.email}
                    </div>
                    <div className="w-full md:w-1/12 p-2">
                        <small className="text-sm font-bold text-primary">Role</small> <br />
                        {category(data.role)}
                    </div>
                    <div className="w-full md:w-2/12 p-2">
                        <small className="text-sm font-bold text-primary">Action</small><br />
                        <div className="flex gap-1">
                            <EditUser selectedUser={data}/>
                            <DeleteUser selectedUser={data}/>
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
 export default UserPage

 {/* <section className="flex p-10 items-center mx-auto"> 
                <div className=" justify-items-center bg-[#020100] p-8 rounded-lg shadow-md text-white">
                    <Image 
                        src= {profile}
                        alt= "Profile Picture" 
                        width={100}
                        height={100}
                        className='flex rounded-lg w-52 h-52  '/> 
                    <h1 className="font-bold text-xl p-2"> Ardavand Radhiyya Dirgham</h1>
                    <p className="flex text-start m-4"> Contact Me !</p>
                        <div className="flex gap-2">
                            <a href="https://www.instagram.com" target="blank"><button className="ig hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">Instagram</button></a>
                            <a href="https://github.com" target="blank"><button className="bg-blue-800 hover:bg-blue-900 text-white font-bold py-2 px-4 rounded">GitHub</button></a>
                            <a href="https://web.whatsapp.com" target="blank"><button className="bg-green-600 hover:bg-green-900 text-white font-bold py-2 px-4 rounded">Whatsapp</button></a>
                        </div>
                </div>
            </section> */}
 