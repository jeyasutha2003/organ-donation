const envConfig = {
  port: 5000,
  mongoDbUri:
    // 'mongodb+srv://admin:admin%40123@cluster0.uvw80do.mongodb.net/?appName=Cluster0',
    'mongodb://admin:admin%40123@ac-l6if5wy-shard-00-00.wk05xh5.mongodb.net:27017,ac-l6if5wy-shard-00-01.wk05xh5.mongodb.net:27017,ac-l6if5wy-shard-00-02.wk05xh5.mongodb.net:27017/?ssl=true&replicaSet=atlas-u0epnp-shard-0&authSource=admin&appName=Cluster0',
  jwtSecret: 'change-this-secret',
  allowedOrigins: ['http://localhost:5173'],
}

export default envConfig
