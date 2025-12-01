import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from 'graphql';
import cors from 'cors';
import dotenv from 'dotenv';
import { typeDefs } from './schema/typeDefs.js';
import { resolvers } from './schema/resolvers.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Build GraphQL schema
const schema = buildSchema(typeDefs);

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: {
        ...resolvers.Query,
        ...resolvers.Mutation
    },
    graphiql: true, // Enable GraphiQL interface
    customFormatErrorFn: (error) => ({
        message: error.message,
        locations: error.locations,
        path: error.path,
    })
}));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Employee Management GraphQL API',
        endpoints: {
            graphql: '/graphql',
            graphiql: '/graphql (browser)',
            health: '/health'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
    console.log(`🔧 GraphiQL interface: http://localhost:${PORT}/graphql`);
});

export default app;
