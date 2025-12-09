# School Management API - NestJS + TypeORM Learning Exercise

A starter template for learning NestJS and TypeORM by building a School Management API. This repository provides a complete skeleton structure with educational comments and TODO markers to guide your learning journey.

## 📚 Learning Objectives

By working through this exercise, you will learn:

- **NestJS Fundamentals**: Modules, Controllers, Services, Dependency Injection
- **TypeORM Basics**: Entities, Repositories, Relationships, Migrations
- **RESTful API Design**: HTTP methods, DTOs, Validation
- **Authentication & Authorization**: Guards, Interceptors
- **Database Design**: Entity relationships, Foreign keys, Indexes
- **Best Practices**: Code organization, Separation of concerns

## 🚀 Prerequisites

Before starting, make sure you have:

- **Node.js** (v18 or higher)
- **pnpm** package manager (install with `npm install -g pnpm`)
- **MySQL** database server (or use Docker)
- Basic knowledge of **TypeScript** and **JavaScript**
- Familiarity with **REST APIs** concepts

## 📦 Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and update with your database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USERNAME=root
   DB_PASSWORD=your_password
   DB_DATABASE=school_management
   ```

4. **Create the database**
   ```sql
   CREATE DATABASE school_management;
   ```

## 🏃 Running the Application

### Development Mode
```bash
pnpm start:dev
```

The application will start on `http://localhost:3000` (or the port specified in `.env`).

### Production Mode
```bash
pnpm build
pnpm start:prod
```

## 🗄️ Database Schema Synchronization

### Understanding `sync:entities` Script

This project uses a custom entity synchronization script instead of TypeORM's built-in `synchronize: true` option. This approach:

- **Safer**: Only runs when explicitly called, not on every app start
- **Controllable**: You can enable/disable specific entities via `entities-map.json`
- **Educational**: Shows how to programmatically work with TypeORM

### How to Use `sync:entities`

1. **Enable/Disable Entities**

   Edit `entities-map.json` to control which entities are synchronized:
   ```json
   {
     "Manager": {
       "enabled": true,
       "path": "src/entities/manager.entity"
     },
     "School": {
       "enabled": false,  // This entity will be skipped
       "path": "src/entities/school.entity"
     }
   }
   ```

2. **Run the Synchronization Script**
```bash
   pnpm run sync:entities
   ```

   This script will:
   - Read `entities-map.json` to find enabled entities
   - Dynamically import the entity classes
   - Create a TypeORM connection with `synchronize: true`
   - Create/update database tables for enabled entities
   - Log which tables were created
   - Exit cleanly

3. **What Happens**

   - Tables are created based on your entity classes
   - If you modify an entity and run the script again, tables are updated
   - **⚠️ WARNING**: This can cause data loss if you change column types or remove columns
   - **Only use in development!**

### Production Database Setup

In production, you should:
- Use **migrations** instead of `synchronize: true`
- The main app uses `autoLoadEntities: true` and `synchronize: false` (see `src/ormconfig.ts`)
- This ensures your production database is never accidentally modified

## 📁 Project Structure

```
src/
├── main.ts                 # Application entry point
├── app.module.ts          # Root module
├── ormconfig.ts           # TypeORM configuration
├── common/                # Shared utilities
│   ├── base.entity.ts     # Base entity with timestamps
│   ├── auth.guard.ts      # Authentication guard
│   └── logging.interceptor.ts  # Request logging
├── entities/              # All TypeORM entities (centralized)
│   ├── manager.entity.ts
│   ├── school.entity.ts
│   ├── class.entity.ts
│   ├── teacher.entity.ts
│   └── student.entity.ts
├── modules/               # Feature modules
│   ├── managers/         # Manager module
│   ├── schools/          # School module
│   ├── classes/          # Class module
│   ├── teachers/        # Teacher module
│   └── students/         # Student module
└── scripts/
    └── sync-entities.ts  # Entity synchronization script
```

Each module follows this structure:
```
modules/[name]/
├── dto/               # Data Transfer Objects
├── [name].controller.ts  # HTTP request handlers
├── [name].service.ts     # Business logic
└── [name].module.ts      # Module definition
```

**Note**: All entities are located in the central `src/entities/` folder, not within individual modules.

## 🚀 Advanced Assignment: Modular School API

**Audience**: Students who just learned NestJS + TypeORM, working in pairs.

**Starter Code Provided**: Preconfigured modules, BaseEntity, AuthGuard, LoggingInterceptor, and entity sync script are already set up. Focus on implementing the business logic.

### 📋 Part 1: Entity Relationships

Implement these entities with proper TypeORM relationships:

- **Manager**: name, email, password → hasMany Schools
- **School**: name, address → belongsTo Manager, hasMany Teachers, hasMany Classes
- **Class**: grade (1-12), label (A, B, C...) → belongsTo School, hasMany Students
- **Teacher**: name, subject → belongsTo School
- **Student**: name, age → belongsTo Class, belongsTo School

**Challenge**: Handle foreign key consistency (e.g., student must belong to school through class).

### 🏗️ Part 2: Module Architecture

Each module must have:
- Controller (with LoggingInterceptor & AuthGuard)
- Service (with Repository injection)
- DTOs with class-validator

### 🛠️ Part 3: Required Endpoints

**Managers**: Create manager, Login (returns managerId)

**Schools**: Create (logged manager only), Update, Delete (cascade), Get all with manager name

**Classes**: Create (within manager's school), Move class to another school

**Teachers**: CRUD, Get all in school, Get grouped by subject

**Students**: Create (validate class belongs to school), Move between classes, Delete, Get by school/class, Search by name (LIKE)

### ⚙️ Part 4: Entity Auto-Sync Script

The `sync:entities` script is provided. Understand how it:
- Reads `entities-map.json`
- Dynamically loads enabled entities
- Configures TypeORM programmatically
- Runs `synchronize: true`

### 🔐 Part 5: Authorization

AuthGuard must:
- Read `managerId` from header
- Validate manager exists
- Attach manager to request

Controllers creating/updating schools must verify: `school.managerId === req.managerId`

### 💾 Part 6: Transactions

Implement at least 1 transaction using `connection.transaction()`:
- Moving student between classes
- Moving class between schools

### 🔍 Part 7: Complex Query

Create `GET /schools/:id/summary` returning:
```json
{
  "schoolName": "...",
  "manager": "...",
  "totalTeachers": 14,
  "totalStudents": 312,
  "classes": [{"grade": 5, "label": "B", "studentCount": 28}]
}
```

Requires: joins, groupBy, nested relations, TypeORM QueryBuilder.

---

## 🎓 Step-by-Step Exercise Guide

This exercise is designed to be completed step-by-step. Follow along and fill in the TODOs as you go. Each step builds on the previous one, so don't skip ahead!

---

### Step 1: Look Around the Repository 🗺️

**Goal**: Familiarize yourself with the project structure and understand what needs to be implemented.

#### 1.1 Explore the Project Structure

**TODO**: Navigate through the following directories and files:

- **`src/entities/`** - This is where all your database entities live
  - Open `manager.entity.ts`, `school.entity.ts`, `class.entity.ts`, `teacher.entity.ts`, `student.entity.ts`
  - Notice they all have TODO comments indicating where TypeORM decorators need to be added
  - See how they extend `BaseEntity` to inherit common fields

- **`src/common/base.entity.ts`** - The base class for all entities
  - TODO: Add TypeORM decorators for `createdAt` and `updatedAt` timestamps
  - Hint: Use `@CreateDateColumn()` and `@UpdateDateColumn()` from `typeorm`

- **`src/modules/`** - Each feature has its own module
  - Explore `managers/`, `schools/`, `classes/`, `teachers/`, `students/`
  - Each module contains:
    - `*.controller.ts` - HTTP route handlers (with TODO comments)
    - `*.service.ts` - Business logic (with TODO comments)
    - `*.module.ts` - Module configuration
    - `dto/` - Data Transfer Objects for validation

- **`src/scripts/sync-entities.ts`** - Database synchronization script
  - This script reads `entities-map.json` and creates database tables
  - TODO: Understand how it works (it's already implemented, but read through it!)

- **`entities-map.json`** - Configuration file for entity synchronization
  - TODO: Check which entities are enabled/disabled
  - You'll need to enable entities as you complete them

#### 1.2 Understand the Architecture

**TODO**: Read the comments in these files to understand NestJS concepts:

- **`src/common/auth.guard.ts`** - Learn about Guards
  - Guards run before route handlers
  - This one checks for `x-manager-id` header (simplified auth for learning)

- **`src/common/logging.interceptor.ts`** - Learn about Interceptors
  - Interceptors can transform requests/responses
  - This one logs incoming requests

- **`src/app.module.ts`** - Root module that ties everything together
  - See how modules are imported
  - Notice TypeORM configuration

#### 1.3 Check the DTOs

**TODO**: Look at the DTO files in each module's `dto/` folder:
- They define the shape of data for API requests
- TODO: Add validation decorators (we'll do this in Step 4)

**Hint**: DTOs use `class-validator` decorators like `@IsString()`, `@IsEmail()`, `@IsNotEmpty()`

---

### Step 2: Fill in the Entities 🏗️

**Goal**: Add TypeORM decorators to transform plain TypeScript classes into database entities.

#### 2.1 Start with BaseEntity

**File**: `src/common/base.entity.ts`

**TODO**: Add TypeORM decorators to the `BaseEntity` class:

```typescript
// TODO: Import these from 'typeorm':
// - CreateDateColumn
// - UpdateDateColumn

// TODO: Add decorators to the fields:
// - @CreateDateColumn() for createdAt
// - @UpdateDateColumn() for updatedAt
```

**Hint**: 
- `@CreateDateColumn()` automatically sets the value when a record is created
- `@UpdateDateColumn()` automatically updates the value when a record is modified
- These decorators don't need a `@Column()` decorator - they're special TypeORM column types

**Example**:
```typescript
import { CreateDateColumn, UpdateDateColumn } from 'typeorm';

export abstract class BaseEntity {
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

#### 2.2 Add Decorators to Manager Entity

**File**: `src/entities/manager.entity.ts`

**TODO**: Add TypeORM decorators to transform this into a database entity:

```typescript
// TODO: Import these from 'typeorm':
// - Entity
// - PrimaryGeneratedColumn
// - Column

// TODO: Add @Entity('managers') decorator to the class
// This tells TypeORM to create a table named 'managers'

// TODO: Add @PrimaryGeneratedColumn() to the id field
// This creates an auto-incrementing primary key

// TODO: Add @Column() to each field (name, email, phoneNumber)
// You can specify column options like:
// - @Column({ type: 'varchar', length: 255 })
// - @Column({ nullable: true }) if the field is optional
```

**Hint**:
- `@Entity('managers')` - The string is the table name in the database
- `@PrimaryGeneratedColumn()` - Creates an auto-incrementing ID
- `@Column()` - Creates a regular column. TypeORM will infer the type from TypeScript, but you can be explicit

**Example**:
```typescript
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { BaseEntity } from '../common/base.entity';

@Entity('managers')
export class Manager extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phoneNumber: string;
}
```

#### 2.3 Repeat for Other Entities

**TODO**: Add decorators to the remaining entities:
- `src/entities/school.entity.ts`
- `src/entities/class.entity.ts`
- `src/entities/teacher.entity.ts`
- `src/entities/student.entity.ts`

**Hint**: Follow the same pattern as Manager:
1. Import necessary decorators from `typeorm`
2. Add `@Entity('table_name')` to the class
3. Add `@PrimaryGeneratedColumn()` to the `id` field
4. Add `@Column()` to each property

**Advanced TODO**: For entities with relationships (like School → Manager), we'll add those in Step 3!

---

### Step 3: Set Up Database Synchronization 🔄

**Goal**: Understand and use the `sync-entities` script to create database tables.

#### 3.1 Understand the Sync Script

**File**: `src/scripts/sync-entities.ts`

**TODO**: Read through this file (it's already implemented, but understand it!):
- It reads `entities-map.json` to find enabled entities
- Dynamically imports entity classes
- Creates a TypeORM connection with `synchronize: true`
- Creates/updates database tables

**Key Points**:
- ⚠️ **WARNING**: `synchronize: true` can cause data loss in production!
- Only use this script in development
- In production, use migrations instead

#### 3.2 Configure entities-map.json

**File**: `entities-map.json` (in project root)

**TODO**: Enable the entities you've completed:

```json
{
  "Manager": {
    "enabled": true,  // TODO: Set to true after adding decorators
    "path": "src/entities/manager.entity"
  },
  "School": {
    "enabled": false,  // TODO: Set to true after adding decorators
    "path": "src/entities/school.entity"
  }
  // ... etc
}
```

**Hint**: 
- Only enable entities that have TypeORM decorators added
- If you enable an entity without decorators, the script will fail

#### 3.3 Run the Sync Script

**TODO**: Run the synchronization script:

```bash
pnpm run sync:entities
```

**What to expect**:
- The script will connect to your database
- It will create tables for enabled entities
- You'll see console output showing which tables were created
- The script will exit cleanly

**Troubleshooting**:
- If you get connection errors, check your `.env` file
- If you get import errors, make sure entity decorators are correct
- If tables aren't created, check `entities-map.json` has `enabled: true`

#### 3.4 Verify Tables Were Created

**TODO**: Check your MySQL database to verify tables exist:

```sql
USE school_management;
SHOW TABLES;
```

You should see tables like `managers`, `schools`, etc. (depending on what you enabled)

**Hint**: You can also check table structure:
```sql
DESCRIBE managers;
```

---

### Step 4: Fill in the Routes (Controllers & Services) 🛣️

**Goal**: Implement the business logic and HTTP endpoints for each module.

#### 4.1 Start with Managers Module

**Files to work on**:
- `src/modules/managers/managers.service.ts`
- `src/modules/managers/managers.controller.ts`
- `src/modules/managers/managers.module.ts`
- `src/modules/managers/dto/create-manager.dto.ts`

#### 4.1.1 Enable Repository Injection

**File**: `src/modules/managers/managers.service.ts`

**TODO**: Uncomment the repository injection:

```typescript
constructor(
  // TODO: Uncomment this once you've added TypeORM decorators to Manager entity
  @InjectRepository(Manager)
  private readonly managerRepository: Repository<Manager>,
) {}
```

**Hint**: 
- `@InjectRepository(Manager)` tells NestJS to inject the TypeORM repository
- The repository provides methods like `find()`, `findOne()`, `create()`, `save()`, `remove()`

#### 4.1.2 Enable TypeORM in Module

**File**: `src/modules/managers/managers.module.ts`

**TODO**: Uncomment the TypeORM module import:

```typescript
// TODO: Uncomment this once you've added TypeORM decorators to Manager entity
// TypeOrmModule.forFeature([Manager])
```

**Hint**: 
- `TypeOrmModule.forFeature([Manager])` makes the Manager repository available for injection
- This must be done in the module where you want to use the repository

#### 4.1.3 Implement Service Methods

**File**: `src/modules/managers/managers.service.ts`

**TODO**: Implement the `findAll()` method:

```typescript
async findAll(): Promise<Manager[]> {
  // TODO: Use this.managerRepository.find() to get all managers
  // Hint: find() returns a Promise, so you can use await
  // return await this.managerRepository.find();
}
```

**TODO**: Implement the `create()` method:

```typescript
async create(createManagerDto: CreateManagerDto): Promise<Manager> {
  // TODO: 
  // 1. Use this.managerRepository.create(createManagerDto) to create an entity instance
  // 2. Use this.managerRepository.save(manager) to save it to the database
  // 3. Return the saved manager
  // 
  // Hint:
  // const manager = this.managerRepository.create(createManagerDto);
  // return await this.managerRepository.save(manager);
}
```

**TODO**: Add more methods (optional for now, but good practice):
- `findOne(id: number)` - Get a single manager by ID
- `update(id: number, updateDto)` - Update a manager
- `remove(id: number)` - Delete a manager

**Hint**: 
- `findOne({ where: { id } })` - Find by ID
- `save()` - Can be used for both create and update
- `remove()` or `delete()` - Delete a record

#### 4.1.4 Add Validation to DTOs

**File**: `src/modules/managers/dto/create-manager.dto.ts`

**TODO**: Add validation decorators:

```typescript
// TODO: Import validation decorators from 'class-validator':
// - IsString
// - IsEmail
// - IsNotEmpty
// - IsOptional (if some fields are optional)

// TODO: Add decorators to each field:
// - @IsString() for string fields
// - @IsEmail() for email field
// @IsNotEmpty() for required fields
```

**Example**:
```typescript
import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

export class CreateManagerDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;
}
```

**Hint**: 
- Validation decorators ensure incoming data is valid
- NestJS automatically validates DTOs if `ValidationPipe` is enabled (check `main.ts`)

#### 4.1.5 Test Your Endpoints

**TODO**: Start the development server and test:

```bash
pnpm start:dev
```

**Test GET /managers**:
```bash
curl -H "x-manager-id: 1" http://localhost:3000/managers
```

**Test POST /managers**:
```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -H "x-manager-id: 1" \
  -d '{"name":"John Doe","email":"john@example.com","phoneNumber":"123-456-7890"}' \
  http://localhost:3000/managers
```

**Hint**: 
- The `x-manager-id` header is required by the `AuthGuard`
- This is a simplified auth mechanism for learning purposes

#### 4.2 Repeat for Other Modules

**TODO**: Follow the same pattern for:
- `schools` module
- `classes` module
- `teachers` module
- `students` module

**Hint**: Each module follows the same structure:
1. Add TypeORM decorators to entity
2. Enable repository injection in service
3. Enable `TypeOrmModule.forFeature` in module
4. Implement service methods
5. Add validation to DTOs
6. Test endpoints

#### 4.3 Add Entity Relationships (Advanced)

**TODO**: Once basic CRUD is working, add relationships:

**Example - School belongs to Manager**:
```typescript
// In src/entities/school.entity.ts
import { ManyToOne, JoinColumn } from 'typeorm';

@ManyToOne(() => Manager)
@JoinColumn({ name: 'manager_id' })
manager: Manager;
```

**TODO**: Update queries to include relations:
```typescript
// In schools.service.ts
async findAll(): Promise<School[]> {
  return await this.schoolRepository.find({
    relations: ['manager']  // Include related manager data
  });
}
```

**Hint**: 
- `@ManyToOne` - Many schools belong to one manager
- `@OneToMany` - One manager has many schools
- `@OneToOne` - One-to-one relationship
- `@ManyToMany` - Many-to-many relationship

---

### Step 5: Advanced Features 🚀

Once you've completed the basic CRUD operations, try these advanced features:

**TODO**: Implement additional endpoints:
- `GET /:id` - Get a single resource by ID
- `PATCH /:id` - Update a resource
- `DELETE /:id` - Delete a resource

**TODO**: Add error handling:
- Handle not found errors (404)
- Handle validation errors (400)
- Handle server errors (500)

**TODO**: Add pagination:
- Limit number of results
- Add page numbers
- Use TypeORM's `skip()` and `take()` methods

**TODO**: Add filtering and sorting:
- Filter by query parameters
- Sort by different fields
- Use TypeORM's `where` and `orderBy` options

**TODO**: Write tests:
- Unit tests for services
- Integration tests for controllers
- Use Jest (already configured in the project)

## 🔑 Key Concepts Explained

### Modules

Modules are the building blocks of NestJS applications. They organize code into logical units:
- Each feature has its own module
- Modules can import other modules
- Controllers and services are registered in modules

### Dependency Injection

NestJS uses dependency injection to manage dependencies:
```typescript
constructor(
  @InjectRepository(Manager)
  private readonly managerRepository: Repository<Manager>
) {}
```
The framework automatically provides the `Repository` instance.

### Guards

Guards determine if a request should be handled by a route handler:
- Run before the route handler
- Can throw exceptions to deny access
- Useful for authentication and authorization

### Interceptors

Interceptors can:
- Transform data before/after route handler execution
- Add extra logic (like logging)
- Transform exceptions
- Extend basic function behavior

### Entities

Entities represent database tables:
- Use decorators to define columns and relationships
- Extend `BaseEntity` for common fields
- TypeORM automatically maps them to database tables

### DTOs (Data Transfer Objects)

DTOs define the shape of data for API requests:
- Used for validation
- Provide type safety
- Document API contracts

## 🛠️ Available Scripts

- `pnpm start:dev` - Start development server with hot reload
- `pnpm build` - Build the application
- `pnpm start:prod` - Start production server
- `pnpm sync:entities` - Synchronize database schema (development only)
- `pnpm db:reset` - Placeholder for database reset script
- `pnpm test` - Run unit tests
- `pnpm lint` - Lint code

## 📝 TODO Checklist

Track your progress as you work through the exercise. Check off items as you complete them!

### Step 1: Look Around the Repository ✅
- [ ] Explored `src/entities/` directory and read entity files
- [ ] Read `src/common/base.entity.ts` and understood base classes
- [ ] Explored module structure in `src/modules/`
- [ ] Read `src/scripts/sync-entities.ts` to understand database sync
- [ ] Checked `entities-map.json` configuration
- [ ] Read `src/common/auth.guard.ts` to understand guards
- [ ] Read `src/common/logging.interceptor.ts` to understand interceptors
- [ ] Reviewed DTO files in each module

### Step 2: Fill in the Entities 🏗️
- [ ] Added `@CreateDateColumn()` and `@UpdateDateColumn()` to `BaseEntity`
- [ ] Added TypeORM decorators to `Manager` entity
- [ ] Added TypeORM decorators to `School` entity
- [ ] Added TypeORM decorators to `Class` entity
- [ ] Added TypeORM decorators to `Teacher` entity
- [ ] Added TypeORM decorators to `Student` entity
- [ ] Added entity relationships (ManyToOne, OneToMany, etc.)

### Step 3: Set Up Database Synchronization 🔄
- [ ] Read and understood `sync-entities.ts` script
- [ ] Updated `entities-map.json` to enable completed entities
- [ ] Ran `pnpm run sync:entities` successfully
- [ ] Verified tables were created in MySQL database
- [ ] Checked table structure using `DESCRIBE` command

### Step 4: Fill in the Routes (Controllers & Services) 🛣️
- [ ] Enabled repository injection in `ManagersService`
- [ ] Enabled `TypeOrmModule.forFeature` in `ManagersModule`
- [ ] Implemented `findAll()` in `ManagersService`
- [ ] Implemented `create()` in `ManagersService`
- [ ] Added validation decorators to `CreateManagerDto`
- [ ] Tested GET /managers endpoint
- [ ] Tested POST /managers endpoint
- [ ] Repeated above steps for `Schools` module
- [ ] Repeated above steps for `Classes` module
- [ ] Repeated above steps for `Teachers` module
- [ ] Repeated above steps for `Students` module
- [ ] Implemented `findOne(id)` methods in all services
- [ ] Implemented `update(id, dto)` methods in all services
- [ ] Implemented `remove(id)` methods in all services
- [ ] Added GET /:id endpoints in all controllers
- [ ] Added PATCH /:id endpoints in all controllers
- [ ] Added DELETE /:id endpoints in all controllers
- [ ] Added validation to all DTOs
- [ ] Created update DTOs (separate from create DTOs)

### Step 5: Advanced Features 🚀
- [ ] Added error handling (404, 400, 500)
- [ ] Implemented pagination
- [ ] Added filtering by query parameters
- [ ] Added sorting functionality
- [ ] Used entity relationships in queries (with `relations`)
- [ ] Wrote unit tests for services
- [ ] Wrote integration tests for controllers

## 🐛 Troubleshooting

### Database Connection Errors

- Check your `.env` file has correct credentials
- Ensure MySQL is running
- Verify the database exists

### Entity Synchronization Issues

- Make sure entity classes have proper decorators
- Check `entities-map.json` has correct paths
- Verify entity classes are exported correctly

### Import Errors

- Run `pnpm install` to ensure all dependencies are installed
- Check that TypeORM decorators are added before using repositories

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🎯 Next Steps

After completing this exercise, consider:

1. Adding authentication (JWT tokens)
2. Implementing role-based access control
3. Adding file uploads
4. Creating database migrations
5. Adding Swagger/OpenAPI documentation
6. Deploying to a cloud platform

## 📄 License

This is a learning exercise template. Feel free to use it for educational purposes.

---

Happy coding! 🚀
