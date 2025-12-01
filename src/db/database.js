export class Database {
    constructor() {
        this.employees = [
            {
                id: '1',
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@company.com',
                phone: '+1-555-0101',
                position: 'Senior Developer',
                department: 'Engineering',
                salary: 95000,
                joinDate: '2022-01-15',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '2',
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane.smith@company.com',
                phone: '+1-555-0102',
                position: 'Product Manager',
                department: 'Product',
                salary: 105000,
                joinDate: '2021-06-20',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '3',
                firstName: 'Mike',
                lastName: 'Johnson',
                email: 'mike.j@company.com',
                phone: '+1-555-0103',
                position: 'UX Designer',
                department: 'Design',
                salary: 85000,
                joinDate: '2023-03-10',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '4',
                firstName: 'Sophia',
                lastName: 'Williams',
                email: 'sophia.w@company.com',
                phone: '+1-555-0104',
                position: 'Frontend Developer',
                department: 'Engineering',
                salary: 92000,
                joinDate: '2022-11-18',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '5',
                firstName: 'Daniel',
                lastName: 'Brown',
                email: 'daniel.b@company.com',
                phone: '+1-555-0105',
                position: 'Backend Developer',
                department: 'Engineering',
                salary: 98000,
                joinDate: '2021-04-25',
                status: 'inactive',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '6',
                firstName: 'Emma',
                lastName: 'Davis',
                email: 'emma.d@company.com',
                phone: '+1-555-0106',
                position: 'Project Manager',
                department: 'Management',
                salary: 105000,
                joinDate: '2020-09-12',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '7',
                firstName: 'Liam',
                lastName: 'Miller',
                email: 'liam.m@company.com',
                phone: '+1-555-0107',
                position: 'QA Engineer',
                department: 'Quality Assurance',
                salary: 78000,
                joinDate: '2023-01-30',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '8',
                firstName: 'Olivia',
                lastName: 'Garcia',
                email: 'olivia.g@company.com',
                phone: '+1-555-0108',
                position: 'Data Analyst',
                department: 'Analytics',
                salary: 88000,
                joinDate: '2022-02-14',
                status: 'inactive',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '4',
                firstName: 'Sophia',
                lastName: 'Williams',
                email: 'sophia.w@company.com',
                phone: '+1-555-0104',
                position: 'Frontend Developer',
                department: 'Engineering',
                salary: 92000,
                joinDate: '2022-11-18',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '5',
                firstName: 'Daniel',
                lastName: 'Brown',
                email: 'daniel.b@company.com',
                phone: '+1-555-0105',
                position: 'Backend Developer',
                department: 'Engineering',
                salary: 98000,
                joinDate: '2021-04-25',
                status: 'inactive',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '6',
                firstName: 'Emma',
                lastName: 'Davis',
                email: 'emma.d@company.com',
                phone: '+1-555-0106',
                position: 'Project Manager',
                department: 'Management',
                salary: 105000,
                joinDate: '2020-09-12',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '7',
                firstName: 'Liam',
                lastName: 'Miller',
                email: 'liam.m@company.com',
                phone: '+1-555-0107',
                position: 'QA Engineer',
                department: 'Quality Assurance',
                salary: 78000,
                joinDate: '2023-01-30',
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: '8',
                firstName: 'Olivia',
                lastName: 'Garcia',
                email: 'olivia.g@company.com',
                phone: '+1-555-0108',
                position: 'Data Analyst',
                department: 'Analytics',
                salary: 88000,
                joinDate: '2022-02-14',
                status: 'inactive',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }


        ];
        this.nextId = 4;
    }

    // Get all employees
    getAllEmployees() {
        return this.employees;
    }

    // Get employee by ID
    getEmployeeById(id) {
        return this.employees.find(emp => emp.id === id);
    }

    // Search employees
    searchEmployees(searchTerm) {
        const search = searchTerm.toLowerCase();
        return this.employees.filter(emp =>
            emp.firstName.toLowerCase().includes(search) ||
            emp.lastName.toLowerCase().includes(search) ||
            emp.email.toLowerCase().includes(search) ||
            emp.department.toLowerCase().includes(search) ||
            emp.position.toLowerCase().includes(search)
        );
    }

    // Create employee
    createEmployee(input) {
        const newEmployee = {
            id: String(this.nextId++),
            ...input,
            status: 'active',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.employees.push(newEmployee);
        return newEmployee;
    }

    // Update employee
    updateEmployee(id, input) {
        const index = this.employees.findIndex(emp => emp.id === id);
        if (index === -1) {
            throw new Error('Employee not found');
        }
        this.employees[index] = {
            ...this.employees[index],
            ...input,
            updatedAt: new Date().toISOString()
        };
        return this.employees[index];
    }

    // Delete employee
    deleteEmployee(id) {
        const index = this.employees.findIndex(emp => emp.id === id);
        if (index === -1) {
            throw new Error('Employee not found');
        }
        this.employees.splice(index, 1);
        return true;
    }

    // Get statistics
    getStatistics() {
        const totalEmployees = this.employees.length;
        const departments = [...new Set(this.employees.map(emp => emp.department))];
        const totalSalary = this.employees.reduce((sum, emp) => sum + emp.salary, 0);
        const averageSalary = totalEmployees > 0 ? totalSalary / totalEmployees : 0;

        return {
            totalEmployees,
            totalDepartments: departments.length,
            averageSalary: Math.round(averageSalary),
            departments
        };
    }
}

// Create singleton instance
export const db = new Database();
