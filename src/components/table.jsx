function Table({ title, columns, data, view }) {
    return (
        <section className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            {/* Table Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">

                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        {title}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Track your latest records.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => view?.(true)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    View All
                </button>

            </div>

            {/* Table */}
            <div className="overflow-x-auto">

                <table className="min-w-full text-left text-sm">

                    {/* Table Head */}
                    <thead className="border-b border-slate-200 bg-slate-50">
                        <tr>
                            {orderColumns.map((item) => (
                                <th
                                    key={item.accessor}
                                    className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-slate-500"
                                >
                                    {item.header}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody className="divide-y divide-slate-100">

                        {data.map((row, index) => (

                            <tr
                                key={index}
                                className="transition-colors duration-150 hover:bg-blue-50/40"
                            >

                                {orderColumns.map((col) => {

                                    const value = row[col.accessor];

                                    /* Status */
                                    if (col.accessor === "status") {

                                        const statusStyle = {
                                            Completed:
                                                "bg-emerald-50 text-emerald-700 ring-emerald-200",

                                            Preparing:
                                                "bg-blue-50 text-blue-700 ring-blue-200",

                                            Pending:
                                                "bg-amber-50 text-amber-700 ring-amber-200",

                                            Cancelled:
                                                "bg-red-50 text-red-700 ring-red-200",

                                            Active:
                                                "bg-emerald-50 text-emerald-700 ring-emerald-200",

                                            Inactive:
                                                "bg-slate-100 text-slate-600 ring-slate-200",
                                        }[value] ||
                                        "bg-slate-100 text-slate-600 ring-slate-200";

                                        return (
                                            <td
                                                key={col.accessor}
                                                className="whitespace-nowrap px-5 py-4"
                                            >
                                                {value ? (
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyle}`}
                                                    >
                                                        {value}
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-400">
                                                        -
                                                    </span>
                                                )}
                                            </td>
                                        );
                                    }

                                    /* Action */
                                    if (col.accessor === "action") {

                                        return (
                                            <td
                                                key={col.accessor}
                                                className="whitespace-nowrap px-5 py-4"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => view?.(true)}
                                                    className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-600 transition-colors duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                                                >
                                                    View
                                                </button>
                                            </td>
                                        );
                                    }

                                    /* Normal Cell */
                                    return (
                                        <td
                                            key={col.accessor}
                                            className="whitespace-nowrap px-5 py-4 font-medium text-slate-700"
                                        >
                                            {value ?? (
                                                <span className="font-normal text-slate-400">
                                                    -
                                                </span>
                                            )}
                                        </td>
                                    );
                                })}

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {/* Empty State */}
            {data.length === 0 && (
                <div className="flex min-h-40 items-center justify-center px-5">
                    <p className="text-sm text-slate-400">
                        No records found.
                    </p>
                </div>
            )}

        </section>
    );
}

export default Table;