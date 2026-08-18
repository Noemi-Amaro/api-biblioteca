CREATE DATABASE `biblioteca_db`;
USE `biblioteca_db`;

CREATE TABLE `livro` (
id INT auto_increment primary key,
titulo varchar(150) not null,
autor varchar(100) not null,
ano int not null,
disponivel boolean not null default true
);

CREATE TABLE autor (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    nacionalidade VARCHAR(255)
    ano_nascimento INT NOT NULL
);

CREATE TABLE usuario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL
);