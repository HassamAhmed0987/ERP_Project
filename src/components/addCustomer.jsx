function AddCustomer() {
  return (
    <form className="space-y-5">

      {/* Customer Name */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Customer Name
        </label>

        <input
          type="text"
          name="name"
          placeholder="Enter customer name"
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
        />
      </div>

      {/* Email */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Email Address
        </label>

        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Phone Number
        </label>

        <input
          type="tel"
          name="phone"
          placeholder="+92 300 1234567"
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
        />
      </div>

      {/* Address */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Address
        </label>

        <textarea
          name="address"
          rows="3"
          placeholder="Enter customer address"
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
        />
      </div>

      {/* Status */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Status
        </label>

        <select
          name="status"
          defaultValue="Active"
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">

        <button
          type="button"
          className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
        >
          Add Customer
        </button>

      </div>

    </form>
  );
}

export default AddCustomer;