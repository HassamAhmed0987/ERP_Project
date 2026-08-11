// import { X } from "lucide-react"



// function Modal({ title, children, onClose }) {
//     return (
//         <div>
//             <div>
//                 <div>
//                     <h1>Title</h1>
//                     <X />
//                 </div>
//                 <div>
//                     {children}
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Modal



import { X } from "lucide-react";

function Modal({ isOpen, title, children, onClose }) {

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-blue-100 px-5 py-4">

          <h1 className="text-lg font-bold text-slate-800">
            {title}
          </h1>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
          >
            <X size={20} />
          </button>

        </div>

        {/* Content */}
        <div className="p-5">
          {children}
        </div>

      </div>

    </div>
  );
}

export default Modal;