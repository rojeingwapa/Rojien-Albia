import { Card } from "./card"

export default function(){ 
  return( 
    <div>
      <div className="bg-gradient-to-r from-orange-100 to-pink-200 w-300 ml-3 h-100 shadow-lg shadow-black/60"> 
      <h1 className="text-center">Rojien Albia</h1>
      <div className="flex flex-row">
    <div className="mt-7  ml-40 border-1 w-50 p-3 rounded-md shadow-lg shadow-black/60 hover:shadow-xl shadow-black/100 hover:-translate-y-2 transition">
      <Card cardText="Card 1" descriptionText="This is card" buttonColor="bg-gradient-to-r from-blue-500 to-purple-600" buttonText="click it!"/>
    </div>
    <div className="mt-7  ml-3 border-1 w-50 p-3 rounded-md shadow-lg shadow-black/60 hover:shadow-xl shadow-black/100 hover:-translate-y-2 transition">
      <Card cardText="Card 1" descriptionText="This is card" buttonColor="bg-gradient-to-r from-blue-500 to-purple-600" buttonText="click it!"/>
    </div>
    <div className="mt-7  ml-3 border-1 w-50 p-3 rounded-md shadow-lg shadow-black/60 hover:shadow-xl shadow-black/100 hover:-translate-y-2 transition">
      <Card cardText="Card 1" descriptionText="This is card" buttonColor="bg-gradient-to-r from-blue-500 to-purple-600" buttonText="click it!"/>
    </div>
    <div className="mt-7  ml-3 border-1 w-50 p-3 rounded-md shadow-lg shadow-black/60 hover:shadow-xl shadow-black/100 hover:-translate-y-2 transition">
      <Card cardText="Card 1" descriptionText="This is card" buttonColor="bg-gradient-to-r from-blue-500 to-purple-600" buttonText="click it!"/>
    </div>
    </div>
    </div>
     </div>
  )
}