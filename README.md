## Project Overview

This is a Carbon Credit Ledger API built with Node.js/Express and PostgreSQL. The system tracks carbon credit records using a blockchain-inspired approach with SHA256 hashing for data integrity and immutability.

## Architecture

### Core Components

**Data Flow:**
- Carbon credits are stored in two related tables: `Details` (core data) and `HashToId` (hash mapping with status tracking)
- Each record gets a SHA256 hash computed from `project_name|registry|vintage|quantity`
- Status changes (created → retired) create new entries in `HashToId` while preserving history

**Key Models:**
- `Details`: Stores carbon credit information (project_name, registry, vintage, quantity)
- `HashToId`: Maps SHA256 hashes to detail records with status tracking (created/sold/retired)

**API Endpoints:**
- `POST /records` - Create new carbon credit record
- `GET /records/:id` - Retrieve record by hash ID
- `POST /records/:id/retire` - Retire a carbon credit record

### Database Schema

The system uses a composite primary key approach in `HashToId` with both `hash` and `status` as primary keys, allowing multiple status entries for the same hash while maintaining referential integrity.

## Development Commands

### Setup and Installation
```bash
# Install dependencies
npm install

# Start development server (with auto-reload)
npm start
```

### Environment Configuration
Create a `.env` file with:
```
PORT=3000
DB_NAME=your_db_name
DB_USER=your_db_user  
DB_PORT=5432
```

Note: Database password is currently empty in the configuration.


## Code Organization

```
/
├── index.js              # Main application entry point
├── controller/
│   └── records.js        # API route handlers for carbon credit operations
├── utils/
│   ├── db.js            # Database connection and initialization
│   └── model/
│       ├── Details.model.js    # Carbon credit details model
│       └── HashToId.model.js   # Hash-to-ID mapping with status
└── package.json         # Dependencies and scripts
```

## Development Guidelines

### Hash Generation
- Hashes are computed as SHA256 of concatenated string: `${project_name}|${registry}|${vintage}|${quantity}`
- Hash uniqueness prevents duplicate records
- Same hash can have multiple status entries (created, retired, etc.)

### Status Management
- Records start with 'created' status
- Retiring a record creates a new entry with 'retired' status
- Historical status changes are preserved through composite primary keys


## Technology Stack

- **Runtime**: Node.js with ES modules (`"type": "module"`)
- **Framework**: Express.js v5
- **Database**: PostgreSQL with Sequelize ORM
- **Development**: Nodemon for auto-reload
- **Security**: Crypto module for SHA256 hashing
- **Environment**: dotenv for configuration