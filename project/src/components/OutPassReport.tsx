import React, { useMemo } from 'react';
import type { OutPass } from '../types';

interface OutPassReportProps {
	outPasses: OutPass[];
	month: string; // YYYY-MM
	onChangeMonth: (value: string) => void;
}

export default function OutPassReport({ outPasses, month, onChangeMonth }: OutPassReportProps) {
	const monthStart = month + '-01';

	const data = useMemo(() => {
		const [year, mon] = month.split('-').map(Number);
		if (!year || !mon) return { total: 0, items: [] as OutPass[] };
		const items = outPasses.filter(o => {
			const d = new Date(o.departure_date + 'T00:00:00');
			return d.getFullYear() === year && d.getMonth() + 1 === mon;
		});
		return { total: items.length, items };
	}, [outPasses, month]);

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Monthly Out-pass Report</h1>
					<p className="text-gray-600">How many students are going home this month and their return times.</p>
				</div>
				<div className="flex items-center space-x-3">
					<label className="text-sm text-gray-700">Month</label>
					<input
						type="month"
						value={month}
						onChange={(e) => onChangeMonth(e.target.value)}
						className="border border-gray-300 rounded-md px-3 py-2 text-sm"
					/>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
					<p className="text-sm text-gray-600">Total Going Home</p>
					<p className="text-3xl font-semibold text-gray-900">{data.total}</p>
				</div>
			</div>

			<div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
				<table className="min-w-full divide-y divide-gray-200">
					<thead className="bg-gray-50">
						<tr>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departure</th>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Return Date & Time</th>
						</tr>
					</thead>
					<tbody className="bg-white divide-y divide-gray-200">
						{data.items.map(o => (
							<tr key={o.id}>
								<td className="px-4 py-3 text-sm text-gray-900">{o.student?.full_name || o.student_id}</td>
								<td className="px-4 py-3 text-sm text-gray-700">{o.purpose}</td>
								<td className="px-4 py-3 text-sm text-gray-700">{o.departure_date} {o.departure_time}</td>
								<td className="px-4 py-3 text-sm text-gray-700">{o.return_date} {o.return_time}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}



