create table usuarios (
	id uuid not null primary key,
	username varchar(100) not null unique,
	password varchar not null,
	tipo varchar not null
);