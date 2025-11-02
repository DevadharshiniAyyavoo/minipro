import React, { useState } from 'react';
import type { User, AttendanceRecord } from '../types';

interface AttendancePageProps {
	students: User[];
	date: string;
	records: AttendanceRecord[];
	onChangeDate: (date: string) => void;
	onMark: (student: User, date: string, status: 'present' | 'absent') => void;
	onBulkMark?: (studentIds: string[], date: string, status: 'present' | 'absent') => void;
}

export default function AttendancePage({ students, date, records, onChangeDate, onMark, onBulkMark }: AttendancePageProps) {
	const recordsByStudentId = new Map(records.map(r => [r.student_id, r]));
	const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());

	const handleCheckboxChange = (studentId: string, checked: boolean) => {
		const newSelected = new Set(selectedStudents);
		if (checked) {
			newSelected.add(studentId);
		} else {
			newSelected.delete(studentId);
		}
		setSelectedStudents(newSelected);
	};

	const handleSelectAll = () => {
		if (selectedStudents.size === students.length) {
			setSelectedStudents(new Set());
		} else {
			setSelectedStudents(new Set(students.map(s => s.id)));
		}
	};

	const handleBulkMarkPresent = () => {
		if (onBulkMark && selectedStudents.size > 0) {
			onBulkMark(Array.from(selectedStudents), date, 'present');
			setSelectedStudents(new Set());
		}
	};

	const handleBulkMarkAbsent = () => {
		if (onBulkMark && selectedStudents.size > 0) {
			onBulkMark(Array.from(selectedStudents), date, 'absent');
			setSelectedStudents(new Set());
		}
	};

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Daily Attendance</h1>
					<p className="text-gray-600">Mark attendance for each student by department, year, and room.</p>
				</div>
				<div className="flex items-center space-x-3">
					<label className="text-sm text-gray-700">Date</label>
					<input
						type="date"
						value={date}
						onChange={(e) => onChangeDate(e.target.value)}
						className="border border-gray-300 rounded-md px-3 py-2 text-sm"
					/>
				</div>
			</div>

			{/* Bulk Actions */}
			{onBulkMark && (
				<div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center space-x-4">
							<span className="text-sm font-medium text-blue-900">
								{selectedStudents.size} student(s) selected
							</span>
							<button
								onClick={handleSelectAll}
								className="text-sm text-blue-600 hover:text-blue-800 underline"
							>
								{selectedStudents.size === students.length ? 'Deselect All' : 'Select All'}
							</button>
						</div>
						<div className="flex space-x-2">
							<button
								onClick={handleBulkMarkPresent}
								disabled={selectedStudents.size === 0}
								className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
							>
								Mark Selected as Present
							</button>
							<button
								onClick={handleBulkMarkAbsent}
								disabled={selectedStudents.size === 0}
								className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
							>
								Mark Selected as Absent
							</button>
						</div>
					</div>
				</div>
			)}

			<div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
				<table className="min-w-full divide-y divide-gray-200">
					<thead className="bg-gray-50">
						<tr>
							{onBulkMark && (
								<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									<input
										type="checkbox"
										checked={selectedStudents.size === students.length && students.length > 0}
										onChange={handleSelectAll}
										className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
									/>
								</th>
							)}
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
							<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
							<th className="px-4 py-3"></th>
						</tr>
					</thead>
					<tbody className="bg-white divide-y divide-gray-200">
						{students.map((s) => {
							const rec = recordsByStudentId.get(s.id);
							const current = rec?.status || 'absent';
							return (
								<tr key={s.id} className={selectedStudents.has(s.id) ? 'bg-blue-50' : ''}>
									{onBulkMark && (
										<td className="px-4 py-3">
											<input
												type="checkbox"
												checked={selectedStudents.has(s.id)}
												onChange={(e) => handleCheckboxChange(s.id, e.target.checked)}
												className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
											/>
										</td>
									)}
									<td className="px-4 py-3 text-sm text-gray-900">{s.full_name}</td>
									<td className="px-4 py-3 text-sm text-gray-700">{s.department || '-'}</td>
									<td className="px-4 py-3 text-sm text-gray-700">{s.year ?? '-'}</td>
									<td className="px-4 py-3 text-sm text-gray-700">{s.room_number || '-'}</td>
									<td className="px-4 py-3">
										<span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${current === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
											{current === 'present' ? 'Present' : 'Absent'}
										</span>
									</td>
									<td className="px-4 py-3 space-x-2">
										<button
											onClick={() => onMark(s, date, 'present')}
											className="px-3 py-1 text-xs rounded-md bg-green-600 text-white hover:bg-green-700"
										>
											Mark Present
										</button>
										<button
											onClick={() => onMark(s, date, 'absent')}
											className="px-3 py-1 text-xs rounded-md bg-red-600 text-white hover:bg-red-700"
										>
											Mark Absent
										</button>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div>
	);
}



