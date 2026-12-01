IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Enquiries]') AND type in (N'U'))
BEGIN
  CREATE TABLE [dbo].[Enquiries] (
    [id] INT IDENTITY(1,1) PRIMARY KEY,
    [type] NVARCHAR(20) NOT NULL,
    [firstName] NVARCHAR(100) NULL,
    [lastName] NVARCHAR(100) NULL,
    [name] NVARCHAR(150) NULL,
    [agency] NVARCHAR(150) NULL,
    [email] NVARCHAR(150) NOT NULL,
    [phone] NVARCHAR(50) NULL,
    [courseInterest] NVARCHAR(150) NULL,
    [citizenship] NVARCHAR(100) NULL,
    [country] NVARCHAR(100) NULL,
    [message] NVARCHAR(MAX) NOT NULL,
    [privacyConsent] BIT NULL,
    [createdAt] DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
  );
END
