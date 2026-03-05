export interface Tech {
  id: string;
  name: string;
  hourlyRate: number;
}

export interface JobType {
  id: string;
  name: string;
  category: string;
  flatRateHours: number;
  avgPartsRetail: number;
  avgPartsCost: number;
  benchmarkPartsMarkup: number;
}

export interface Job {
  id: string;
  jobTypeId: string;
  techId: string;
  date: string;
  laborCharged: number;
  laborHoursActual: number;
  laborHoursBilled: number;
  partsRetail: number;
  partsCost: number;
  isComeback: boolean;
  comebackReason?: string;
  bayNumber: number;
  bayHoursUsed: number;
}

export const sampleTechs: Tech[] = [
  { id: "t1", name: "Mike Torres", hourlyRate: 35 },
  { id: "t2", name: "Dave Chen", hourlyRate: 32 },
  { id: "t3", name: "Ray Johnson", hourlyRate: 30 },
  { id: "t4", name: "Chris Nakamura", hourlyRate: 28 },
];

export const sampleJobTypes: JobType[] = [
  { id: "jt1", name: "Oil Change", category: "Maintenance", flatRateHours: 0.5, avgPartsRetail: 45, avgPartsCost: 18, benchmarkPartsMarkup: 150 },
  { id: "jt2", name: "Brake Pad Replace (Front)", category: "Brakes", flatRateHours: 1.5, avgPartsRetail: 180, avgPartsCost: 65, benchmarkPartsMarkup: 175 },
  { id: "jt3", name: "Brake Pad Replace (Rear)", category: "Brakes", flatRateHours: 1.5, avgPartsRetail: 195, avgPartsCost: 72, benchmarkPartsMarkup: 170 },
  { id: "jt4", name: "Timing Belt", category: "Engine", flatRateHours: 4.0, avgPartsRetail: 320, avgPartsCost: 110, benchmarkPartsMarkup: 190 },
  { id: "jt5", name: "Alternator Replace", category: "Electrical", flatRateHours: 2.0, avgPartsRetail: 380, avgPartsCost: 160, benchmarkPartsMarkup: 137 },
  { id: "jt6", name: "AC Recharge", category: "HVAC", flatRateHours: 1.0, avgPartsRetail: 85, avgPartsCost: 25, benchmarkPartsMarkup: 240 },
  { id: "jt7", name: "Transmission Flush", category: "Drivetrain", flatRateHours: 1.5, avgPartsRetail: 120, avgPartsCost: 40, benchmarkPartsMarkup: 200 },
  { id: "jt8", name: "Suspension Strut Replace", category: "Suspension", flatRateHours: 3.0, avgPartsRetail: 450, avgPartsCost: 190, benchmarkPartsMarkup: 137 },
  { id: "jt9", name: "Diagnostic Scan", category: "Diagnostic", flatRateHours: 1.0, avgPartsRetail: 0, avgPartsCost: 0, benchmarkPartsMarkup: 0 },
  { id: "jt10", name: "Tire Rotation", category: "Tires", flatRateHours: 0.5, avgPartsRetail: 0, avgPartsCost: 0, benchmarkPartsMarkup: 0 },
  { id: "jt11", name: "Water Pump Replace", category: "Cooling", flatRateHours: 3.5, avgPartsRetail: 280, avgPartsCost: 95, benchmarkPartsMarkup: 195 },
  { id: "jt12", name: "Spark Plug Replace (V6)", category: "Engine", flatRateHours: 2.0, avgPartsRetail: 90, avgPartsCost: 30, benchmarkPartsMarkup: 200 },
  { id: "jt13", name: "Battery Replace", category: "Electrical", flatRateHours: 0.5, avgPartsRetail: 185, avgPartsCost: 110, benchmarkPartsMarkup: 68 },
  { id: "jt14", name: "Head Gasket Repair", category: "Engine", flatRateHours: 10.0, avgPartsRetail: 420, avgPartsCost: 140, benchmarkPartsMarkup: 200 },
  { id: "jt15", name: "Wheel Alignment", category: "Tires", flatRateHours: 1.0, avgPartsRetail: 0, avgPartsCost: 0, benchmarkPartsMarkup: 0 },
];

// Generate 30 sample jobs across different techs and types
export const sampleJobs: Job[] = [
  // Mike Torres - experienced, efficient, lower comeback rate
  { id: "j1", jobTypeId: "jt1", techId: "t1", date: "2026-03-01", laborCharged: 50, laborHoursActual: 0.4, laborHoursBilled: 0.5, partsRetail: 48, partsCost: 19, isComeback: false, bayNumber: 1, bayHoursUsed: 0.5 },
  { id: "j2", jobTypeId: "jt2", techId: "t1", date: "2026-03-01", laborCharged: 185, laborHoursActual: 1.3, laborHoursBilled: 1.5, partsRetail: 175, partsCost: 62, isComeback: false, bayNumber: 1, bayHoursUsed: 1.5 },
  { id: "j3", jobTypeId: "jt4", techId: "t1", date: "2026-03-02", laborCharged: 480, laborHoursActual: 3.5, laborHoursBilled: 4.0, partsRetail: 340, partsCost: 115, isComeback: false, bayNumber: 1, bayHoursUsed: 4.0 },
  { id: "j4", jobTypeId: "jt8", techId: "t1", date: "2026-03-02", laborCharged: 360, laborHoursActual: 2.8, laborHoursBilled: 3.0, partsRetail: 460, partsCost: 185, isComeback: false, bayNumber: 1, bayHoursUsed: 3.0 },
  { id: "j5", jobTypeId: "jt14", techId: "t1", date: "2026-03-03", laborCharged: 1200, laborHoursActual: 9.0, laborHoursBilled: 10.0, partsRetail: 440, partsCost: 145, isComeback: false, bayNumber: 1, bayHoursUsed: 9.5 },
  { id: "j6", jobTypeId: "jt9", techId: "t1", date: "2026-03-03", laborCharged: 120, laborHoursActual: 0.8, laborHoursBilled: 1.0, partsRetail: 0, partsCost: 0, isComeback: false, bayNumber: 1, bayHoursUsed: 1.0 },
  { id: "j7", jobTypeId: "jt1", techId: "t1", date: "2026-03-04", laborCharged: 50, laborHoursActual: 0.4, laborHoursBilled: 0.5, partsRetail: 42, partsCost: 18, isComeback: false, bayNumber: 1, bayHoursUsed: 0.5 },
  { id: "j8", jobTypeId: "jt11", techId: "t1", date: "2026-03-04", laborCharged: 420, laborHoursActual: 3.2, laborHoursBilled: 3.5, partsRetail: 290, partsCost: 98, isComeback: false, bayNumber: 1, bayHoursUsed: 3.5 },
  // Dave Chen - decent, but slower on some jobs, higher parts markup
  { id: "j9", jobTypeId: "jt1", techId: "t2", date: "2026-03-01", laborCharged: 50, laborHoursActual: 0.7, laborHoursBilled: 0.5, partsRetail: 52, partsCost: 18, isComeback: false, bayNumber: 2, bayHoursUsed: 0.7 },
  { id: "j10", jobTypeId: "jt2", techId: "t2", date: "2026-03-01", laborCharged: 185, laborHoursActual: 2.0, laborHoursBilled: 1.5, partsRetail: 195, partsCost: 68, isComeback: false, bayNumber: 2, bayHoursUsed: 2.0 },
  { id: "j11", jobTypeId: "jt5", techId: "t2", date: "2026-03-02", laborCharged: 240, laborHoursActual: 2.5, laborHoursBilled: 2.0, partsRetail: 350, partsCost: 155, isComeback: false, bayNumber: 2, bayHoursUsed: 2.5 },
  { id: "j12", jobTypeId: "jt6", techId: "t2", date: "2026-03-02", laborCharged: 120, laborHoursActual: 1.2, laborHoursBilled: 1.0, partsRetail: 90, partsCost: 28, isComeback: false, bayNumber: 2, bayHoursUsed: 1.2 },
  { id: "j13", jobTypeId: "jt7", techId: "t2", date: "2026-03-03", laborCharged: 180, laborHoursActual: 1.8, laborHoursBilled: 1.5, partsRetail: 110, partsCost: 38, isComeback: true, comebackReason: "Fluid leak at drain plug", bayNumber: 2, bayHoursUsed: 1.8 },
  { id: "j14", jobTypeId: "jt12", techId: "t2", date: "2026-03-03", laborCharged: 240, laborHoursActual: 2.5, laborHoursBilled: 2.0, partsRetail: 85, partsCost: 28, isComeback: false, bayNumber: 2, bayHoursUsed: 2.5 },
  { id: "j15", jobTypeId: "jt3", techId: "t2", date: "2026-03-04", laborCharged: 185, laborHoursActual: 1.8, laborHoursBilled: 1.5, partsRetail: 200, partsCost: 75, isComeback: false, bayNumber: 2, bayHoursUsed: 1.8 },
  // Ray Johnson - fast but sloppy, high comeback rate
  { id: "j16", jobTypeId: "jt1", techId: "t3", date: "2026-03-01", laborCharged: 50, laborHoursActual: 0.3, laborHoursBilled: 0.5, partsRetail: 40, partsCost: 20, isComeback: false, bayNumber: 3, bayHoursUsed: 0.4 },
  { id: "j17", jobTypeId: "jt2", techId: "t3", date: "2026-03-01", laborCharged: 185, laborHoursActual: 1.0, laborHoursBilled: 1.5, partsRetail: 160, partsCost: 60, isComeback: true, comebackReason: "Brake squeal - pads not seated", bayNumber: 3, bayHoursUsed: 1.2 },
  { id: "j18", jobTypeId: "jt13", techId: "t3", date: "2026-03-02", laborCharged: 60, laborHoursActual: 0.3, laborHoursBilled: 0.5, partsRetail: 175, partsCost: 105, isComeback: false, bayNumber: 3, bayHoursUsed: 0.4 },
  { id: "j19", jobTypeId: "jt10", techId: "t3", date: "2026-03-02", laborCharged: 25, laborHoursActual: 0.3, laborHoursBilled: 0.5, partsRetail: 0, partsCost: 0, isComeback: false, bayNumber: 3, bayHoursUsed: 0.3 },
  { id: "j20", jobTypeId: "jt6", techId: "t3", date: "2026-03-03", laborCharged: 120, laborHoursActual: 0.8, laborHoursBilled: 1.0, partsRetail: 80, partsCost: 25, isComeback: true, comebackReason: "AC not cold - leak not detected", bayNumber: 3, bayHoursUsed: 0.8 },
  { id: "j21", jobTypeId: "jt15", techId: "t3", date: "2026-03-03", laborCharged: 90, laborHoursActual: 0.7, laborHoursBilled: 1.0, partsRetail: 0, partsCost: 0, isComeback: false, bayNumber: 3, bayHoursUsed: 0.7 },
  { id: "j22", jobTypeId: "jt1", techId: "t3", date: "2026-03-04", laborCharged: 50, laborHoursActual: 0.3, laborHoursBilled: 0.5, partsRetail: 38, partsCost: 17, isComeback: false, bayNumber: 3, bayHoursUsed: 0.4 },
  // Chris Nakamura - apprentice level, learning
  { id: "j23", jobTypeId: "jt1", techId: "t4", date: "2026-03-01", laborCharged: 50, laborHoursActual: 0.8, laborHoursBilled: 0.5, partsRetail: 46, partsCost: 19, isComeback: false, bayNumber: 4, bayHoursUsed: 0.8 },
  { id: "j24", jobTypeId: "jt10", techId: "t4", date: "2026-03-01", laborCharged: 25, laborHoursActual: 0.6, laborHoursBilled: 0.5, partsRetail: 0, partsCost: 0, isComeback: false, bayNumber: 4, bayHoursUsed: 0.6 },
  { id: "j25", jobTypeId: "jt1", techId: "t4", date: "2026-03-02", laborCharged: 50, laborHoursActual: 0.7, laborHoursBilled: 0.5, partsRetail: 44, partsCost: 18, isComeback: false, bayNumber: 4, bayHoursUsed: 0.7 },
  { id: "j26", jobTypeId: "jt12", techId: "t4", date: "2026-03-02", laborCharged: 240, laborHoursActual: 3.0, laborHoursBilled: 2.0, partsRetail: 88, partsCost: 30, isComeback: false, bayNumber: 4, bayHoursUsed: 3.0 },
  { id: "j27", jobTypeId: "jt13", techId: "t4", date: "2026-03-03", laborCharged: 60, laborHoursActual: 0.7, laborHoursBilled: 0.5, partsRetail: 180, partsCost: 108, isComeback: true, comebackReason: "Terminal corrosion - not cleaned", bayNumber: 4, bayHoursUsed: 0.7 },
  { id: "j28", jobTypeId: "jt6", techId: "t4", date: "2026-03-03", laborCharged: 120, laborHoursActual: 1.5, laborHoursBilled: 1.0, partsRetail: 82, partsCost: 25, isComeback: false, bayNumber: 4, bayHoursUsed: 1.5 },
  { id: "j29", jobTypeId: "jt1", techId: "t4", date: "2026-03-04", laborCharged: 50, laborHoursActual: 0.6, laborHoursBilled: 0.5, partsRetail: 45, partsCost: 19, isComeback: false, bayNumber: 4, bayHoursUsed: 0.6 },
  { id: "j30", jobTypeId: "jt15", techId: "t4", date: "2026-03-04", laborCharged: 90, laborHoursActual: 1.3, laborHoursBilled: 1.0, partsRetail: 0, partsCost: 0, isComeback: false, bayNumber: 4, bayHoursUsed: 1.3 },
];
