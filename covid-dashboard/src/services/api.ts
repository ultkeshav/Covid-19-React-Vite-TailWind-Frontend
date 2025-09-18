// API service for connecting to Spring Boot backend
const API_BASE_URL = 'http://localhost:8092/api/data'; // Update with your backend URL

export interface CSVFile {
  id: string;
  name: string;
  uploadDate: string;
  rowCount: number;
}

export interface CSVData {
  id: string;
  [key: string]: any; // Dynamic fields based on CSV structure
}

export interface FilterParams {
  country?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  size?: number;
}

export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

class ApiService {
  // Get all uploaded CSV files
  async getCSVFiles(): Promise<CSVFile[]> {
    // Return mock data only, no API call
    return [
      { id: '1', name: 'covid_19_clean_complete.csv', uploadDate: '2024-01-15T10:30:00Z', rowCount: 49068 },
      { id: '2', name: 'country_wise_latest.csv', uploadDate: '2024-01-16T14:20:00Z', rowCount: 187 },
      { id: '3', name: 'day_wise.csv', uploadDate: '2024-01-17T09:15:00Z', rowCount: 188 },
      { id: '4', name: 'full_grouped.csv', uploadDate: '2024-01-18T16:45:00Z', rowCount: 35156 },
      { id: '5', name: 'usa_county_wise.csv', uploadDate: '2024-01-19T11:30:00Z', rowCount: 627920 },
      { id: '6', name: 'worldometer_data.csv', uploadDate: '2024-01-20T13:20:00Z', rowCount: 209 }
    ];
  }

  // Get data from a specific CSV file with filters and pagination
  async getCSVData(fileId: string, filters: FilterParams = {}): Promise<PagedResponse<CSVData>> {
    // Return mock data only, no API call
    return this.getMockData(filters);
  }

  // Get unique countries from a CSV file
  async getCountries(fileId: string): Promise<string[]> {
    // Return mock countries only, no API call
    return ['USA', 'India', 'UK', 'Germany', 'France', 'Italy', 'Spain', 'Australia', 'Japan', 'Brazil', 'Russia', 'Canada', 'Mexico'];
  }

  private getMockData(filters: FilterParams): PagedResponse<CSVData> {
    // Extended mock data for pagination testing (30 entries)
    const mockData: CSVData[] = [
      { id: '1', country: 'USA', date: '2024-01-15', confirmed: 103802702, deaths: 1127152, recovered: 101675550, active: 0 },
      { id: '2', country: 'India', date: '2024-01-16', confirmed: 44690738, deaths: 530779, recovered: 44159959, active: 0 },
      { id: '3', country: 'France', date: '2024-01-17', confirmed: 38997490, deaths: 174865, recovered: 38822625, active: 0 },
      { id: '4', country: 'Germany', date: '2024-01-18', confirmed: 38437756, deaths: 174979, recovered: 38262777, active: 0 },
      { id: '5', country: 'Brazil', date: '2024-01-19', confirmed: 37717201, deaths: 702664, recovered: 37014537, active: 0 },
      { id: '6', country: 'Japan', date: '2024-01-20', confirmed: 33320438, deaths: 74694, recovered: 33245744, active: 0 },
      { id: '7', country: 'South Korea', date: '2024-01-21', confirmed: 30624500, deaths: 34141, recovered: 30590359, active: 0 },
      { id: '8', country: 'Italy', date: '2024-01-22', confirmed: 25870833, deaths: 190357, recovered: 25680476, active: 0 },
      { id: '9', country: 'UK', date: '2024-01-23', confirmed: 24664254, deaths: 208820, recovered: 24455434, active: 0 },
      { id: '10', country: 'Russia', date: '2024-01-24', confirmed: 22075858, deaths: 397554, recovered: 21678304, active: 0 },
      { id: '11', country: 'Canada', date: '2024-01-25', confirmed: 5000000, deaths: 55000, recovered: 4900000, active: 0 },
      { id: '12', country: 'Mexico', date: '2024-01-26', confirmed: 7000000, deaths: 100000, recovered: 6900000, active: 0 },
      { id: '13', country: 'Spain', date: '2024-01-27', confirmed: 9000000, deaths: 120000, recovered: 8880000, active: 0 },
      { id: '14', country: 'Australia', date: '2024-01-28', confirmed: 3000000, deaths: 20000, recovered: 2980000, active: 0 },
      { id: '15', country: 'USA', date: '2024-01-29', confirmed: 104000000, deaths: 1130000, recovered: 102700000, active: 0 },
      { id: '16', country: 'India', date: '2024-01-30', confirmed: 44700000, deaths: 531000, recovered: 44169000, active: 0 },
      { id: '17', country: 'France', date: '2024-02-01', confirmed: 39050000, deaths: 175000, recovered: 38875000, active: 0 },
      { id: '18', country: 'Germany', date: '2024-02-02', confirmed: 38500000, deaths: 175500, recovered: 38320000, active: 0 },
      { id: '19', country: 'Brazil', date: '2024-02-03', confirmed: 37800000, deaths: 703000, recovered: 37100000, active: 0 },
      { id: '20', country: 'Japan', date: '2024-02-04', confirmed: 33400000, deaths: 75000, recovered: 33300000, active: 0 },
      { id: '21', country: 'South Korea', date: '2024-02-05', confirmed: 30700000, deaths: 34200, recovered: 30660000, active: 0 },
      { id: '22', country: 'Italy', date: '2024-02-06', confirmed: 25900000, deaths: 191000, recovered: 25700000, active: 0 },
      { id: '23', country: 'UK', date: '2024-02-07', confirmed: 24700000, deaths: 209000, recovered: 24500000, active: 0 },
      { id: '24', country: 'Russia', date: '2024-02-08', confirmed: 22100000, deaths: 398000, recovered: 21700000, active: 0 },
      { id: '25', country: 'Canada', date: '2024-02-09', confirmed: 5100000, deaths: 56000, recovered: 5020000, active: 0 },
      { id: '26', country: 'Mexico', date: '2024-02-10', confirmed: 7100000, deaths: 101000, recovered: 6990000, active: 0 },
      { id: '27', country: 'Spain', date: '2024-02-11', confirmed: 9100000, deaths: 121000, recovered: 8980000, active: 0 },
      { id: '28', country: 'Australia', date: '2024-02-12', confirmed: 3100000, deaths: 21000, recovered: 3080000, active: 0 },
      { id: '29', country: 'USA', date: '2024-02-13', confirmed: 105000000, deaths: 1140000, recovered: 103800000, active: 0 },
      { id: '30', country: 'India', date: '2024-02-14', confirmed: 44800000, deaths: 532000, recovered: 44280000, active: 0 }
    ];

    let filteredData = [...mockData];

    if (filters.country) {
      filteredData = filteredData.filter(item => item.country === filters.country);
    }

    if (filters.startDate) {
      filteredData = filteredData.filter(item => item.date >= filters.startDate!);
    }

    if (filters.endDate) {
      filteredData = filteredData.filter(item => item.date <= filters.endDate!);
    }

    const page = filters.page || 0;
    const size = filters.size || 10;
    const startIndex = page * size;
    const endIndex = startIndex + size;
    const content = filteredData.slice(startIndex, endIndex);

    return {
      content,
      totalElements: filteredData.length,
      totalPages: Math.ceil(filteredData.length / size),
      currentPage: page,
      pageSize: size
    };
  }
}

export const apiService = new ApiService();
