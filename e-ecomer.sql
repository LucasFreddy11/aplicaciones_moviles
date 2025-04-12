CREATE TABLE IF NOT EXISTS rol (
	id_rol SERIAL,
	name VARCHAR(50) NOT NULL,
	PRIMARY KEY (id_rol)
);

CREATE TABLE IF NOT EXISTS clients (
	id SERIAL,
	name VARCHAR(100) NOT NULL,
	last_name VARCHAR(100) NOT NULL,
	email VARCHAR(255) NOT NULL UNIQUE,
	password VARCHAR(255) NOT NULL,
	id_rol INT DEFAULT 1,
	PRIMARY KEY (id),
	FOREIGN KEY (id_rol) REFERENCES rol(id_rol)
);

CREATE TABLE IF NOT EXISTS categories (
	id SERIAL,
	name VARCHAR(100) NOT NULL,
	PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS products (
	id SERIAL,
	name VARCHAR(100) NOT NULL,
	description TEXT,
	price NUMERIC(10,2) NOT NULL, 
	stock INT NOT NULL,
	id_category INT,
	PRIMARY KEY (id),
	FOREIGN KEY (id_category) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS pay (
	id SERIAL,
	name VARCHAR(100),
	PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS orders (
	id SERIAL,
	id_client INT,
	id_product INT,
	order_date DATE NOT NULL,
	quantity INT NOT NULL,
	total_price NUMERIC(10,2) NOT NULL,
	pay_method INT,
	PRIMARY KEY (id),
	FOREIGN KEY (id_client) REFERENCES clients(id),
	FOREIGN KEY (id_product) REFERENCES products(id),
	FOREIGN KEY (pay_method) REFERENCES pay(id)
);

CREATE TABLE IF NOT EXISTS review (
	id SERIAL,
	id_client INT,
	id_product INT,
	review_text TEXT,
	PRIMARY KEY (id),
	FOREIGN KEY (id_client) REFERENCES clients(id),
	FOREIGN KEY (id_product) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS discount (
	id SERIAL,
	name VARCHAR(100) NOT NULL,
	percentage NUMERIC(5, 2) NOT NULL,
	start_date DATE NOT NULL, 
	end_date DATE NOT NULL,
	PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS products_discount (
	id SERIAL,
	product_id INT,
	discount_id INT,
	applied_date DATE NOT NULL,
	PRIMARY KEY (id),
	FOREIGN KEY (product_id) REFERENCES products(id),
	FOREIGN KEY (discount_id) REFERENCES discount(id)
);
