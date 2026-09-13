create table usuarios (
	id uuid not null primary key,
	username varchar(100) not null unique,
	password varchar not null,
	nome varchar(200) not null,
	saldo numeric not null default 0,
	tipo varchar not null
);
create table chaves (
	id uuid not null primary key,
	usuario_id uuid not null references usuarios(id),
	chave varchar not null,
	tipo varchar not null
);