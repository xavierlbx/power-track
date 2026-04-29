USE [master]
GO
/****** Object:  Database [powertrack]    Script Date: 30/09/2024 17:51:49 ******/
CREATE DATABASE [powertrack]
 CONTAINMENT = NONE
 ON  PRIMARY 
( NAME = N'powertrack', FILENAME = N'D:\Program Files\Microsoft SQL Server\MSSQL15.MSSQLSERVER\MSSQL\DATA\powertrack.mdf' , SIZE = 8192KB , MAXSIZE = UNLIMITED, FILEGROWTH = 65536KB )
 LOG ON 
( NAME = N'powertrack_log', FILENAME = N'D:\Program Files\Microsoft SQL Server\MSSQL15.MSSQLSERVER\MSSQL\DATA\powertrack_log.ldf' , SIZE = 8192KB , MAXSIZE = 2048GB , FILEGROWTH = 65536KB )
 WITH CATALOG_COLLATION = DATABASE_DEFAULT
GO
ALTER DATABASE [powertrack] SET COMPATIBILITY_LEVEL = 150
GO
IF (1 = FULLTEXTSERVICEPROPERTY('IsFullTextInstalled'))
begin
EXEC [powertrack].[dbo].[sp_fulltext_database] @action = 'enable'
end
GO
ALTER DATABASE [powertrack] SET ANSI_NULL_DEFAULT OFF 
GO
ALTER DATABASE [powertrack] SET ANSI_NULLS OFF 
GO
ALTER DATABASE [powertrack] SET ANSI_PADDING OFF 
GO
ALTER DATABASE [powertrack] SET ANSI_WARNINGS OFF 
GO
ALTER DATABASE [powertrack] SET ARITHABORT OFF 
GO
ALTER DATABASE [powertrack] SET AUTO_CLOSE OFF 
GO
ALTER DATABASE [powertrack] SET AUTO_SHRINK OFF 
GO
ALTER DATABASE [powertrack] SET AUTO_UPDATE_STATISTICS ON 
GO
ALTER DATABASE [powertrack] SET CURSOR_CLOSE_ON_COMMIT OFF 
GO
ALTER DATABASE [powertrack] SET CURSOR_DEFAULT  GLOBAL 
GO
ALTER DATABASE [powertrack] SET CONCAT_NULL_YIELDS_NULL OFF 
GO
ALTER DATABASE [powertrack] SET NUMERIC_ROUNDABORT OFF 
GO
ALTER DATABASE [powertrack] SET QUOTED_IDENTIFIER OFF 
GO
ALTER DATABASE [powertrack] SET RECURSIVE_TRIGGERS OFF 
GO
ALTER DATABASE [powertrack] SET  DISABLE_BROKER 
GO
ALTER DATABASE [powertrack] SET AUTO_UPDATE_STATISTICS_ASYNC OFF 
GO
ALTER DATABASE [powertrack] SET DATE_CORRELATION_OPTIMIZATION OFF 
GO
ALTER DATABASE [powertrack] SET TRUSTWORTHY OFF 
GO
ALTER DATABASE [powertrack] SET ALLOW_SNAPSHOT_ISOLATION OFF 
GO
ALTER DATABASE [powertrack] SET PARAMETERIZATION SIMPLE 
GO
ALTER DATABASE [powertrack] SET READ_COMMITTED_SNAPSHOT OFF 
GO
ALTER DATABASE [powertrack] SET HONOR_BROKER_PRIORITY OFF 
GO
ALTER DATABASE [powertrack] SET RECOVERY FULL 
GO
ALTER DATABASE [powertrack] SET  MULTI_USER 
GO
ALTER DATABASE [powertrack] SET PAGE_VERIFY CHECKSUM  
GO
ALTER DATABASE [powertrack] SET DB_CHAINING OFF 
GO
ALTER DATABASE [powertrack] SET FILESTREAM( NON_TRANSACTED_ACCESS = OFF ) 
GO
ALTER DATABASE [powertrack] SET TARGET_RECOVERY_TIME = 60 SECONDS 
GO
ALTER DATABASE [powertrack] SET DELAYED_DURABILITY = DISABLED 
GO
ALTER DATABASE [powertrack] SET ACCELERATED_DATABASE_RECOVERY = OFF  
GO
ALTER DATABASE [powertrack] SET QUERY_STORE = OFF
GO
USE [powertrack]
GO
/****** Object:  User [powertrack_Usu]    Script Date: 30/09/2024 17:51:50 ******/
CREATE USER [powertrack_Usu] FOR LOGIN [powertrack_Usu] WITH DEFAULT_SCHEMA=[dbo]
GO
ALTER ROLE [db_owner] ADD MEMBER [powertrack_Usu]
GO
/****** Object:  Table [dbo].[Atividade]    Script Date: 30/09/2024 17:51:50 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Atividade](
	[id] [int] IDENTITY(1,1) NOT NULL,
	[nome] [varchar](50) NOT NULL,
	[midia] [varbinary](max) NULL,
	[tipo] [int] NOT NULL,
	[observacoes] [nvarchar](200) NULL,
	[idUsuario] [int] NOT NULL,
 CONSTRAINT [PK_Atividade] PRIMARY KEY CLUSTERED 
(
	[id] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY] TEXTIMAGE_ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Hidratacao]    Script Date: 30/09/2024 17:51:50 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Hidratacao](
	[id] [int] IDENTITY(1,1) NOT NULL,
	[data] [datetime] NOT NULL,
	[quantidade] [float] NOT NULL,
	[idUsuario] [int] NOT NULL,
 CONSTRAINT [PK_Hidratacao] PRIMARY KEY CLUSTERED 
(
	[id] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Medida]    Script Date: 30/09/2024 17:51:50 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Medida](
	[id] [int] IDENTITY(1,1) NOT NULL,
	[data] [datetime] NOT NULL,
	[tipo] [int] NOT NULL,
	[nome] [nvarchar](50) NOT NULL,
	[valor] [int] NOT NULL,
	[idUsuario] [int] NOT NULL,
 CONSTRAINT [PK_Medida] PRIMARY KEY CLUSTERED 
(
	[id] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Meta]    Script Date: 30/09/2024 17:51:50 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Meta](
	[id] [int] IDENTITY(1,1) NOT NULL,
	[tipo] [int] NOT NULL,
	[valor] [float] NOT NULL,
	[notificar] [bit] NOT NULL,
	[horarioInicio] [int] NULL,
	[horarioFinal] [int] NULL,
	[idUsuario] [int] NOT NULL,
 CONSTRAINT [PK_Meta] PRIMARY KEY CLUSTERED 
(
	[id] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Progresso]    Script Date: 30/09/2024 17:51:50 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Progresso](
	[id] [int] IDENTITY(1,1) NOT NULL,
	[data] [datetime] NOT NULL,
	[sentimento] [int] NULL,
	[serie] [int] NULL,
	[repeticao] [int] NULL,
	[carga] [int] NULL,
	[tempo] [int] NULL,
	[velocidade] [int] NULL,
	[idAtividade] [int] NOT NULL,
	[idUsuario] [int] NOT NULL,
 CONSTRAINT [PK_Progresso] PRIMARY KEY CLUSTERED 
(
	[id] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Treino]    Script Date: 30/09/2024 17:51:50 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Treino](
	[id] [int] IDENTITY(1,1) NOT NULL,
	[nome] [varchar](50) NOT NULL,
	[observacoes] [nvarchar](200) NULL,
	[idUsuario] [int] NOT NULL,
 CONSTRAINT [PK_Treino] PRIMARY KEY CLUSTERED 
(
	[id] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[TreinoAtividade]    Script Date: 30/09/2024 17:51:50 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[TreinoAtividade](
	[idTreino] [int] NOT NULL,
	[idAtividade] [int] NOT NULL,
	[serie] [int] NULL,
	[repeticao] [int] NULL,
	[carga] [int] NULL,
	[tempo] [int] NULL,
	[velocidade] [int] NULL,
	[idUsuario] [int] NOT NULL,
 CONSTRAINT [PK_TreinoAtividade] PRIMARY KEY CLUSTERED 
(
	[idTreino] ASC,
	[idAtividade] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Usuario]    Script Date: 30/09/2024 17:51:50 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Usuario](
	[id] [int] IDENTITY(1,1) NOT NULL,
	[nome] [varchar](50) NOT NULL,
	[senha] [varchar](100) NOT NULL,
	[email] [varchar](50) NOT NULL,
	[telefone] [varchar](50) NULL,
	[dataNascimento] [date] NOT NULL,
	[peso] [int] NULL,
	[altura] [int] NULL,
	[genero] [int] NULL,
 CONSTRAINT [PK_Usuario] PRIMARY KEY CLUSTERED 
(
	[id] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
ALTER TABLE [dbo].[Atividade]  WITH CHECK ADD  CONSTRAINT [FK_Usuario_Atividade] FOREIGN KEY([idUsuario])
REFERENCES [dbo].[Usuario] ([id])
GO
ALTER TABLE [dbo].[Atividade] CHECK CONSTRAINT [FK_Usuario_Atividade]
GO
ALTER TABLE [dbo].[Hidratacao]  WITH CHECK ADD  CONSTRAINT [FK_Usuario_Hidratacao] FOREIGN KEY([idUsuario])
REFERENCES [dbo].[Usuario] ([id])
GO
ALTER TABLE [dbo].[Hidratacao] CHECK CONSTRAINT [FK_Usuario_Hidratacao]
GO
ALTER TABLE [dbo].[Medida]  WITH CHECK ADD  CONSTRAINT [FK_Usuario_Medida] FOREIGN KEY([idUsuario])
REFERENCES [dbo].[Usuario] ([id])
GO
ALTER TABLE [dbo].[Medida] CHECK CONSTRAINT [FK_Usuario_Medida]
GO
ALTER TABLE [dbo].[Meta]  WITH CHECK ADD  CONSTRAINT [FK_Usuario_Meta] FOREIGN KEY([idUsuario])
REFERENCES [dbo].[Usuario] ([id])
GO
ALTER TABLE [dbo].[Meta] CHECK CONSTRAINT [FK_Usuario_Meta]
GO
ALTER TABLE [dbo].[Progresso]  WITH CHECK ADD  CONSTRAINT [FK_Atividade_Progresso] FOREIGN KEY([idAtividade])
REFERENCES [dbo].[Atividade] ([id])
GO
ALTER TABLE [dbo].[Progresso] CHECK CONSTRAINT [FK_Atividade_Progresso]
GO
ALTER TABLE [dbo].[Progresso]  WITH CHECK ADD  CONSTRAINT [FK_Usuario_Progresso] FOREIGN KEY([idUsuario])
REFERENCES [dbo].[Usuario] ([id])
GO
ALTER TABLE [dbo].[Progresso] CHECK CONSTRAINT [FK_Usuario_Progresso]
GO
ALTER TABLE [dbo].[Treino]  WITH CHECK ADD  CONSTRAINT [FK_Usuario_Treino] FOREIGN KEY([idUsuario])
REFERENCES [dbo].[Usuario] ([id])
GO
ALTER TABLE [dbo].[Treino] CHECK CONSTRAINT [FK_Usuario_Treino]
GO
ALTER TABLE [dbo].[TreinoAtividade]  WITH CHECK ADD  CONSTRAINT [FK_Atividade_TreinoAtividade] FOREIGN KEY([idAtividade])
REFERENCES [dbo].[Atividade] ([id])
GO
ALTER TABLE [dbo].[TreinoAtividade] CHECK CONSTRAINT [FK_Atividade_TreinoAtividade]
GO
ALTER TABLE [dbo].[TreinoAtividade]  WITH CHECK ADD  CONSTRAINT [FK_Treino_TreinoAtividade] FOREIGN KEY([idTreino])
REFERENCES [dbo].[Treino] ([id])
GO
ALTER TABLE [dbo].[TreinoAtividade] CHECK CONSTRAINT [FK_Treino_TreinoAtividade]
GO
ALTER TABLE [dbo].[TreinoAtividade]  WITH CHECK ADD  CONSTRAINT [FK_Usuario_TreinoAtividade] FOREIGN KEY([idUsuario])
REFERENCES [dbo].[Usuario] ([id])
GO
ALTER TABLE [dbo].[TreinoAtividade] CHECK CONSTRAINT [FK_Usuario_TreinoAtividade]
GO
ALTER TABLE [dbo].[Atividade]  WITH CHECK ADD  CONSTRAINT [CK_Atividade_1] CHECK  (([tipo]=(2) OR [tipo]=(1)))
GO
ALTER TABLE [dbo].[Atividade] CHECK CONSTRAINT [CK_Atividade_1]
GO
ALTER TABLE [dbo].[Medida]  WITH CHECK ADD  CONSTRAINT [CK_Medida_1] CHECK  (([tipo]=(3) OR [tipo]=(2) OR [tipo]=(1)))
GO
ALTER TABLE [dbo].[Medida] CHECK CONSTRAINT [CK_Medida_1]
GO
ALTER TABLE [dbo].[Meta]  WITH CHECK ADD  CONSTRAINT [CK_Meta_1] CHECK  (([tipo]=(3) OR [tipo]=(2) OR [tipo]=(1)))
GO
ALTER TABLE [dbo].[Meta] CHECK CONSTRAINT [CK_Meta_1]
GO
ALTER TABLE [dbo].[Progresso]  WITH CHECK ADD  CONSTRAINT [CK_Progresso_1] CHECK  (([sentimento]=(5) OR [sentimento]=(4) OR [sentimento]=(3) OR [sentimento]=(2) OR [sentimento]=(1) OR [sentimento]=(0)))
GO
ALTER TABLE [dbo].[Progresso] CHECK CONSTRAINT [CK_Progresso_1]
GO
ALTER TABLE [dbo].[Usuario]  WITH CHECK ADD  CONSTRAINT [CK_Usuario_1] CHECK  (([genero]=(2) OR [genero]=(1)))
GO
ALTER TABLE [dbo].[Usuario] CHECK CONSTRAINT [CK_Usuario_1]
GO
EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'(1) Musculação (2) Aeróbico/Cardio' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'Atividade', @level2type=N'CONSTRAINT',@level2name=N'CK_Atividade_1'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'(1) Peso (2) Medida de Circunferência (3) Dobra Cutânea ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'Medida', @level2type=N'CONSTRAINT',@level2name=N'CK_Medida_1'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'(1) Meta de Hidratação (2) Meta de Peso (3) Meta de Treino' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'Meta', @level2type=N'CONSTRAINT',@level2name=N'CK_Meta_1'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'(0) Nenhum 
(1) Feliz 
(2) Motivado
(3) Desmotivado
(4) Triste
(5) Raiva' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'Progresso', @level2type=N'CONSTRAINT',@level2name=N'CK_Progresso_1'
GO
EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'(1) Masculino (2) Feminino ' , @level0type=N'SCHEMA',@level0name=N'dbo', @level1type=N'TABLE',@level1name=N'Usuario', @level2type=N'CONSTRAINT',@level2name=N'CK_Usuario_1'
GO
USE [master]
GO
ALTER DATABASE [powertrack] SET  READ_WRITE 
GO
