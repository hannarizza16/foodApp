import { Form } from "@inertiajs/react";
import React from "react";

interface InputFormProps {
    setIsAddOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const paymentOptions = ['cash', 'credit card'];
const diningOptions = ['dine in', 'take out'];



const InputForm: React.FC<InputFormProps> = ({ setIsAddOpen }) => {
    console.log()

    return (
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
            <div className="bg-white px-6 py-12 shadow-sm sm:rounded-lg sm:px-12">
                <Form action="/food" method="POST" className="space-y-6">

                    <div>
                        <label htmlFor="Name" className="block text-sm/6 font-medium text-gray-900">
                            Name
                        </label>
                        <div className="mt-2">
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="quantity" className="block text-sm/6 font-medium text-gray-900">
                            Quantity
                        </label>
                        <div className="mt-2">
                            <input
                                id="quantity"
                                name="quantity"
                                type="number"
                                required
                                autoComplete="current-quantity"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                        </div>

                        <div>
                            <label htmlFor="order" className="block text-sm/6 font-medium text-gray-900">
                                Order
                            </label>
                            <div className="mt-2">
                                <input
                                    id="order"
                                    name="order"
                                    type="string"
                                    required
                                    autoComplete="current-quantity"
                                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                />
                            </div>

                            <div>
                                <label htmlFor="payment" className="block text-sm/6 font-medium text-gray-900">
                                    Payment
                                </label>
                                <div className="mt-2">
                                    <select name="payment" id="paymnet">
                                        {paymentOptions.map((payment) => (
                                            <option key={payment} value={payment}>{payment}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="dining_option" className="block text-sm/6 font-medium text-gray-900">
                                    Dining Options
                                </label>
                                <div className="mt-2">
                                    <select name="dining_option" id="dining_option">
                                        {diningOptions.map((diningOption) => (
                                            <option key={diningOption} value={diningOption}>{diningOption}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="date" className="block text-sm/6 font-medium text-gray-900">
                                    Date
                                </label>
                                <div className="mt-2">
                                    <input id="date" name="date" type="date" required className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
></input>
                                </div>
                            </div>


                        </div>
                    </div>
                    <div className="mt-6 flex items-center justify-end gap-x-6">
                        <button type="button" className="text-sm/6 font-semibold text-gray-900" onClick={() => setIsAddOpen(false)}>
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            Save
                        </button>
                    </div>
                </Form>
            </div>
        </div>
    )
}

export default InputForm;