export interface DiplomaBook { id: string; year: number; currentRegNumber: number; }
export interface Decision { id: string; decisionNo: string; date: string; summary: string; bookId: string; searchCount: number; }
export interface FieldConfig { id: string; name: string; type: 'String' | 'Number' | 'Date'; }
export interface Diploma { 
  id: string; 
  regNumber: string; 
  diplomaNo: string; 
  studentId: string; 
  fullName: string; 
  dob: string; 
  decisionId: string; 
  dynamicData: Record<string, any>; 
}