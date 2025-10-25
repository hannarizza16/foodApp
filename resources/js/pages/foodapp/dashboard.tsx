import { Head, Link, router } from '@inertiajs/react';
import { table } from 'node:console';
import React, { useState } from 'react';
import InputForm from './inputform';
import EditForm from './editForm';

export type Food = {
  id: number;
  name: string;
  quantity: number;
  order: string;
  payment: 'cash' | 'credit card' | 'gcash';
  dining_option: 'dine in' | 'take out';
  date: string;
};

type Props = {
  foods: Food[];
};

const columns: (keyof Food)[] = ['name', 'quantity', 'order', 'payment', 'dining_option', 'date'];

function FormatDate(dateString: string){
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US',{
        month: 'long', day: 'numeric', year: 'numeric', hour:'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h24'
    })
}


const Dashboard = ({foods}: Props) => {

    const [isAddOpen, setIsAddOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Food | null>(null);

    const handleCloseAddForm = () => {
        setIsAddOpen(false)
    }
     const handleCloseEditForm = () => {
        setIsEditOpen(false)
    }


    return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-base font-semibold text-gray-900">Users</h1>
          <p className="mt-2 text-sm text-gray-700">
            A list of all the users in your account including their name, title, email and role.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">

        <button
            onClick={() => setIsAddOpen(true)}
            className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
            Add User
        </button>

{/* FORM */}
        {isAddOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 backdrop-blur-sm" onClick={handleCloseAddForm}>
                <div className=" bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent" onClick={(e) => e.stopPropagation()}>

                  <button
                    onClick={handleCloseAddForm}
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-xl font-bold mouse-pointer">
                    x 
                  </button>
                  {/* passing of props */}
                  <InputForm setIsAddOpen={setIsAddOpen}/>
                </div>
              </div>
            )} 
{/* END FORM */}
        </div>
      </div>
      
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <table className="relative min-w-full capitalize divide-y divide-gray-300">
              <thead>
                <tr>
                    
                    {columns.map((col) => (
                        <th key={col} scope="col" className="py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-0">
                            {col === 'dining_option' ? col.replace(/_/g, " ") : col }
                        </th>
                    ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {foods.map((food) => (
                  <tr key={food.id}>
                    <td className="py-4 pr-3 pl-4 text-sm font-medium whitespace-nowrap text-gray-900 sm:pl-0">
                      {food.name}
                    </td>

                    {columns.slice(1).map((col) => (
                        <td key={col} className="px-3 py-4 text-sm whitespace-nowrap text-gray-500">
                            {/* {food[col]} */}
                            {col === 'date' ? FormatDate(food[col]) : food[col]}
                        </td>
                    ))}
                        <td className="py-4 pr-4 pl-3 space-x-7 text-right text-sm font-medium whitespace-nowrap sm:pr-0">
                            <button onClick={() => {setIsEditOpen(true); setSelectedItem(food)}} className="text-indigo-600 hover:text-indigo-900">
                                Edit
                            </button>

                      <Link href={`/food/${food.id}`} method='delete' className="text-red-600 hover:text-red-900">
                        Delete <span className="sr-only">, {food.id}</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Edit Form */}
            {/* selectedItem */}
            {isEditOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 backdrop-blur-sm" onClick={handleCloseEditForm}>
                     <div className=" bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={handleCloseEditForm}
                            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-xl font-bold mouse-pointer">
                            x
                        </button>
                        {/* passing of props */}
                        <EditForm selectedItem={selectedItem} setIsEditOpen={setIsEditOpen} />
                    </div>
                </div>
            )} 
            {/* END EDIT FORM */}

          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard;