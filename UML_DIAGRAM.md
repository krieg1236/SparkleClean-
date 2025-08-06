### 1. Class Diagram

**Purpose:**
The class diagram shows the static structure of the system. It includes the main entities (classes), their attributes, methods, and how they are related to one another.

**Context:**
This diagram outlines the core data model used in the SparkleClean system. It highlights users, bookings, services, reviews, and payments. It also shows how these entities interact and depend on each other.

**Diagram:**
![UML Diagram](./diagrams/class_diagram.png)

**Key Relationships:**
* A user can make many bookings.
* A booking is associated with one service.
* Each booking has one payment.
* Users can write multiple reviews.
* Services can have multiple reviews.

___
### 2. Use Case Diagram

**Purpose:**
The use case diagram shows the major functionalities of the system and how users interact with those functions.

**Context:**
The diagram is organized around three main actors: Customer, Admin, and Service Provider. It captures the actions each user type can perform, such as booking a service, processing payments, managing users, and updating booking statuses.

**Diagram:**
![Usecase Diagram](./diagrams/usecase_diagram.png)

___
### 3. Activity Diagram – User Registration

**Purpose:**
This diagram shows the workflow of the user registration process from start to finish, including decision points.

**Context:**
It details each step a new user takes to register, from opening the form to receiving confirmation and being redirected to the dashboard. It also shows validation checks and error handling.

**Diagram:**
![Activity Diagram](./diagrams/activity_diagram.png)

---