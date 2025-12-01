import { db } from '../db/database.js';

export const resolvers = {
    Query: {
        employees: () => {
            console.log('Query: Fetching all employees');
            return db.getAllEmployees();
        },

        employee: (_, { id }) => {
            console.log(`Query: Fetching employee with id ${id}`);
            return db.getEmployeeById(id);
        },

        searchEmployees: (_, { searchTerm }) => {
            console.log(`Query: Searching employees with term "${searchTerm}"`);
            return db.searchEmployees(searchTerm);
        },

        statistics: () => {
            console.log('Query: Fetching statistics');
            return db.getStatistics();
        }
    },

    Mutation: {
        createEmployee: (_, { input }) => {
            console.log('Mutation: Creating employee', input);
            return db.createEmployee(input);
        },

        updateEmployee: (_, { id, input }) => {
            console.log(`Mutation: Updating employee ${id}`, input);
            return db.updateEmployee(id, input);
        },

        deleteEmployee: (_, { id }) => {
            console.log(`Mutation: Deleting employee ${id}`);
            return db.deleteEmployee(id);
        }
    }
};