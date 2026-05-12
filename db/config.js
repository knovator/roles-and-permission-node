module.exports = {
    DB : {
        CONNECTION: process.env.DB_CONNECTION || "mongodb",
        HOST: process.env.DB_HOST || `localhost`,
        PORT: process.env.DB_PORT === "" ? process.env.DB_PORT : process.env.DB_PORT ? `:${process.env.DB_PORT}` : 27017,
        DATABASE: process.env.DB_DATABASE || ``,
        USERNAME: process.env.DB_USERNAME ? `${process.env.DB_USERNAME}:` : '',
        PASSWORD: process.env.DB_PASSWORD ? `${process.env.DB_PASSWORD}@` : ''
    }
}