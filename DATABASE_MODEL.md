___
## **3. Database Design**

---

### **3.1 Entity Relationship Diagram (ERD)**

![Database Model Diagram](./diagrams/database_model.png)

**Key Relationships:**

* A **User** can have many **Bookings**
* A **Service** can be booked many times (linked to many **Bookings**)
* A **Booking** has one **Payment**
* A **User** can write many **Reviews**
* A **Service** can have many **Reviews**

---

### **3.2 Table Descriptions**

#### **Users Table**

* Stores info about people using the app
* Email is unique
* Password is saved securely (bcrypt)
* `id` is the primary key

#### **Services Table**

* Lists all cleaning services offered
* Each service has a name, price, duration, and category

#### **Bookings Table**

* Stores when users book a service
* Linked to both the user and the service
* Has a booking date, time, status, and contact info
* Only allows future dates

#### **Payments Table**

* Connected to one booking
* Stores how the user paid (card or PayPal)
* Also stores status (e.g. completed, refunded)

#### **Reviews Table**

* A user can leave one review per booking
* Reviews are linked to a user, service, and booking
* Ratings are between 1 and 5

---

### **3.3 Normalization (Up to 3NF)**

* **1NF**: Each field has one value (no lists or multiple items in a field)
* **2NF**: All columns depend fully on the whole primary key
* **3NF**: No columns depend on other non-key columns

This design avoids duplicate data and makes future updates easier.

---
