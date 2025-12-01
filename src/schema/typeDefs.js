export const typeDefs = `
  type Employee {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
    phone: String!
    position: String!
    department: String!
    salary: Int!
    joinDate: String!
    status: String!
    createdAt: String!
    updatedAt: String!
  }

  input EmployeeInput {
    firstName: String!
    lastName: String!
    email: String!
    phone: String!
    position: String!
    department: String!
    salary: Int!
    joinDate: String!
  }

  type Statistics {
    totalEmployees: Int!
    totalDepartments: Int!
    averageSalary: Int!
    departments: [String!]!
  }

  type Query {
    employees: [Employee!]!
    employee(id: ID!): Employee
    searchEmployees(searchTerm: String!): [Employee!]!
    statistics: Statistics!
  }

  type Mutation {
    createEmployee(input: EmployeeInput!): Employee!
    updateEmployee(id: ID!, input: EmployeeInput!): Employee!
    deleteEmployee(id: ID!): Boolean!
  }
`;
