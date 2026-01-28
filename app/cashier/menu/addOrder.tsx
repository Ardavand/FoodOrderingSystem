"use client"
import { IOrder } from "@/app/types"
import { BASE_API_URL } from "@/global"
import { getCookie } from "@/lib/client_cookies"
import { useRouter } from "next/navigation"
import { FormEvent, useRef, useState } from "react"
import { toast, ToastContainer } from "react-toastify"
import { ButtonPrimary, ButtonSuccess, ButtonDanger } from "@/components/button"
import { InputGroupComponent } from "@/components/inputComponent"
import Modal from "@/components/modal"
import Select from "@/components/Select"

const AddOrder = ({ orderList } : { orderList: { id: number, qty: number }[] }) => {
    const [isShow, setIsShow] = useState<boolean>(false)
    const [order, setOrder] = useState<IOrder>({

        // orderId: 0,
        id: 0,
        uuid : ``,
        customer : ``,
        table_number: 0, 
        total_price : 0, 
        payment_method : ``,
        status : ``, 
        createdAt : ``, 
        updatedAt : ``,
        userId : 0,
        orderList : []
    })

    const [orderNote, setOrderNote] = useState<string>("")
    const router = useRouter()
    const TOKEN = getCookie("token") || ""
    const formRef = useRef<HTMLFormElement>(null)

    const openModal = () => {
        setOrder({ ...order, orderList})
        setIsShow(true)
        if (formRef.current) formRef.current.reset()
    }

    interface IOrderListItem {
        id: number,
        qty: number
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        try {
            
            const url = `${BASE_API_URL}/order`
            const userId = Number(getCookie("id")) || ""

            if (!userId) {
                toast("User not Found", { hideProgressBar: true, containerId: `toastOrder`, type: `error` })
            }

            const orderList = order.orderList.map((item: IOrderListItem) => ({
                    menuId: item.id,
                    quantity: item.qty,
                    note: orderNote || " "
            }))

            const payload = {
                customer: order.customer,
                table_number: order.table_number,
                payment_method: order.payment_method,
                status: order.status,
                orderlists: orderList,
                user: { id: Number(userId)}
            }

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${TOKEN}`
                },
                body: JSON.stringify(payload)
            })

            const data = await response.json()

            if (data?.status) {
                setIsShow(false)
                toast(data?.message, { hideProgressBar: true, containerId: `toastMenu`, type: `success` })
                setTimeout(() => router.refresh(), 1000)
                
            } else {
                toast(data?.message, { hideProgressBar: true, containerId: `toastMenu`, type: `warning` })
            }
        } catch (error) {
            console.log(error);
            toast(`Something Wrong`, { hideProgressBar: true, containerId: `toastMenu`, type: `error` })
        }
    }


    return (
        <div>
            {/* <ToastContainer containerId={`toastMenu`} /> */}
            <ButtonSuccess type="button" onClick={() => openModal()}>
                <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Add order
                </div>
            </ButtonSuccess>
            <Modal isShow={isShow} onClose={state => setIsShow(state)}>
               <form onSubmit={handleSubmit} ref = {formRef} className="text-left">
                   {/* modal body */}
                   <div className="p-5">
                       <InputGroupComponent id={`costumer`} type="text" value={order.customer}
                           onChange={val => setOrder({ ...order, customer: val })}
                           required={true} label="customer" className="text-black"/>

                       <InputGroupComponent id={`table_number`} type="number" value={order.table_number.toString()}
                           onChange={val => setOrder({ ...order, table_number: Number(val) })}
                           required={true} label="Table" className="text-black"/>
                      

                      <Select id={`payment_method`} value={order.payment_method} label="Payment"
                           required={true} onChange={val => setOrder({ ...order, payment_method: val })} className="text-black">
                           <option value="">--- Select Category ---</option>
                           <option value="CASH">CASH</option>
                           <option value="QRIS">QRIS</option>
                       </Select>

                       <Select id={`status`} value={order.status} label="Status"
                           required={true} onChange={val => setOrder({ ...order, status: val })} className="text-black">
                           <option value="">--- Select Category ---</option>
                           <option value="NEW">NEW</option>
                           <option value="PAID">PAID</option>
                           <option value="DONE">DONE</option>
                       </Select>
                       <InputGroupComponent 
                                id="note"
                                type="text"
                                value={orderNote}
                                onChange={val => setOrderNote(val)}
                                required={true}
                                label="Note"
                                className="text-black" />
                          
                   </div>
                   {/* end modal body */}

                   {/* modal footer */}
                   <div className="w-full p-5 flex rounded-b-2xl shadow">
                       <div className="flex ml-auto gap-2">
                           <ButtonDanger type="button" onClick={() => setIsShow(false)}>
                               Cancel
                           </ButtonDanger>
                           <ButtonPrimary type="submit">
                               Save
                           </ButtonPrimary>
                       </div>
                   </div>
                   {/* end modal footer */}
               </form>
           </Modal>

        </div>
    )
 
 
 

 }  
export default AddOrder
 
