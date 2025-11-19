import { ObjectItem } from "./ObjectItem";

export const ObjectList = ({ data, func, singleObject, goBack, deleteObject }) => {
  return (
    <>
      {singleObject ? (
        <div>
          <div className="bg-white block max-w-sm p-6 border border-gray-400 rounded-xl shadow-xs">
            <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">{singleObject.name}</h5>
            {singleObject.data?.Description && <p className="text-body mb-6">{singleObject.data.Description}</p>}
            {singleObject.data?.price && <p className="text-body mb-6 text-xl">price: {singleObject.data.price}</p>}
            {singleObject.data?.color && <p className="text-body mb-6 text-xl">color: {singleObject.data.color}</p>}
            <button
              onClick={goBack}
              cursor-pointer
              className="inline-flex cursor-pointer hover:bg-indigo-400 items-center text-white  bg-indigo-500 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-gray-700 shadow-4xl font-medium leading-5 rounded-xl text-sm px-4 py-2.5 focus:outline-none"
            >
              go back
              <svg className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
              </svg>
            </button>
            <button
              onClick={() => deleteObject(singleObject.id)}
              className="cursor-pointer mt-3 mx-4 hover:bg-red-300 hover:text-black transition-3 inline-flex items-center text-white  bg-red-500 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-gray-700 shadow-4xl font-medium leading-5 rounded-xl text-sm px-4 py-2.5 focus:outline-none"
            >
              delete
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3">{data.length ? data.map((object) => <ObjectItem key={object.id} func={func} singleObject={object} deleteObject={deleteObject} />) : <h2>Ma'lumotlar topilmadi</h2>}</div>
      )}
    </>
  );
};
