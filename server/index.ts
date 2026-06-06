import express from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import { swaggerSpec } from './config/swagger'
import userRoutes from './routes/users'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// Swagger API Docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  swaggerOptions: { url: '/api-docs/swagger.json' }
}))
app.get('/api-docs/swagger.json', (_req, res) => res.json(swaggerSpec))

// Routes
app.use('/api/v1/users', userRoutes)

// Health check
app.get('/healthz', (_req, res) => res.json({ status: 'ok', service: 'mobilefirst-api' }))

app.listen(PORT, () => {
  console.log(`MobileFirst API running on http://localhost:${PORT}`)
  console.log(`Swagger docs: http://localhost:${PORT}/api-docs`)
})
