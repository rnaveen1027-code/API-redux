export interface Machine {
  id: number;
  machineName: string;
  status: string;
}

export interface Department {
  id: number;
  departmentName: string;
  machines: Machine[];
}

export interface DepartmentState {
  loading: boolean;
  data: Department[];
  error: string | null;
}