-- npx wrangler d1 execute blog-db --local --file=./schema/schema_create.sql
-- npx wrangler d1 execute preview-blog-db --remote --file=./schema/schema_create.sql

DROP TABLE IF EXISTS UserFollowTopic;
DROP TABLE IF EXISTS UserLikeComment;
DROP TABLE IF EXISTS UserLikeArticle;
DROP TABLE IF EXISTS Comments;
DROP TABLE IF EXISTS ArticleContents;
DROP TABLE IF EXISTS ContentCells;
DROP TABLE IF EXISTS Contents;
DROP TABLE IF EXISTS ContentTypes;
DROP TABLE IF EXISTS Articles;
DROP TABLE IF EXISTS ArticleTypes;
DROP TABLE IF EXISTS Topics;
DROP TABLE IF EXISTS Users;

CREATE TABLE IF NOT EXISTS Users (
	userID INTEGER PRIMARY KEY,
	name TEXT NOT NULL,
	email TEXT NOT NULL,
	imageURL TEXT,
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS Topics (
	topicID INTEGER PRIMARY KEY,
	name TEXT NOT NULL,
	imageURL TEXT,
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS ArticleTypes (
	typeID INTEGER PRIMARY KEY,
	name TEXT NOT NULL,
	tagColor TEXT,
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS Articles (
	articleID INTEGER PRIMARY KEY,
	imageURL TEXT,
	headline TEXT NOT NULL,
	datePublished TIMESTAMP,
	topicID INTEGER REFERENCES Topics(topicID),
	typeID INTEGER REFERENCES ArticleTypes(typeID),
	authorID INTEGER REFERENCES Users(userID),
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Type controls the layout of the cells in a content row
CREATE TABLE IF NOT EXISTS ContentTypes (
	typeID INTEGER PRIMARY KEY,
	name TEXT,
	imageURL TEXT,
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Instances of ContentType
CREATE TABLE IF NOT EXISTS Contents (
	contentID INTEGER PRIMARY KEY,
	typeID INTEGER REFERENCES ContentTypes(typeID),
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS ContentCells (
	contentID INTEGER REFERENCES Contents(contentID),
	cellIndex INTEGER NOT NULL,
	cellType TEXT NOT NULL CHECK (cellType IN ('text', 'image', 'number', 'header')),
	val1 TEXT NOT NULL, -- Abstract: May be text, an asset url, or a number
	val2 TEXT,
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	PRIMARY KEY (contentID, cellIndex)
);

-- Probably make a table here for hyperlinks to be placed within text. It would store the link, the cell's ID, the text of the link, and the occurrence number of that text.

-- This table will act as an array of an article's content blocks
CREATE TABLE IF NOT EXISTS ArticleContents (
	articleID INTEGER REFERENCES Articles(articleID),
	contentID INTEGER REFERENCES Contents(contentID),
	contentIndex INTEGER NOT NULL,
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	PRIMARY KEY (articleID, contentID, contentIndex)
);

CREATE TABLE IF NOT EXISTS Comments (
	commentID INTEGER PRIMARY KEY,
	commText TEXT NOT NULL,
	parentCommentID INTEGER REFERENCES Comments(commentID),
	authorID INTEGER REFERENCES Users(userID),
	articleID INTEGER REFERENCES Articles(articleID),
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS UserLikeArticle (
	userID INTEGER REFERENCES Users(userID),
	articleID INTEGER REFERENCES Articles(articleID),
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	PRIMARY KEY (userID, articleID)
);

CREATE TABLE IF NOT EXISTS UserLikeComment (
	userID INTEGER REFERENCES Users(userID),
	commentID INTEGER REFERENCES Comments(commentID),
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	PRIMARY KEY (userID, commentID)
);

CREATE TABLE IF NOT EXISTS UserFollowTopic (
	userID INTEGER REFERENCES Users(userID),
	topicID INTEGER REFERENCES Topics(topicID),
	createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
	PRIMARY KEY (userID, topicID)
);

CREATE TRIGGER ua_trigger_Users
AFTER UPDATE On Users
BEGIN
	UPDATE Users
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE userID = OLD.userID;
END;

CREATE TRIGGER ua_trigger_Topics
AFTER UPDATE ON Topics
BEGIN
	UPDATE Topics
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE topicID = OLD.topicID;
END;

CREATE TRIGGER ua_trigger_ArticleTypes
AFTER UPDATE ON ArticleTypes
BEGIN
	UPDATE ArticleTypes
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE typeID = OLD.typeID;
END;

CREATE TRIGGER ua_trigger_Articles
AFTER UPDATE On Articles
BEGIN
	UPDATE Articles
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE articleID = OLD.articleID;
END;

CREATE TRIGGER ua_trigger_ContentTypes
AFTER UPDATE ON ContentTypes
BEGIN
	UPDATE ContentTypes
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE typeID = OLD.typeID;
END;

CREATE TRIGGER ua_trigger_Contents
AFTER UPDATE On Contents
BEGIN
	UPDATE Contents
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE contentID = OLD.contentID;
END;

CREATE TRIGGER ua_trigger_ContentCells
AFTER UPDATE On ContentCells
BEGIN
	UPDATE ContentCells
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE contentID = OLD.contentID
		AND cellIndex = OLD.cellIndex;
END;

CREATE TRIGGER ua_trigger_ArticleContents
AFTER UPDATE ON ArticleContents
BEGIN
	UPDATE ArticleContents
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE articleID = OLD.articleID
		AND contentID = OLD.contentID
		AND contentIndex = OLD.contentIndex;
END;

CREATE TRIGGER ua_trigger_Comments
AFTER UPDATE On Comments
BEGIN
	UPDATE Comments
	SET updatedAt = CURRENT_TIMESTAMP
	WHERE commentID = OLD.commentID;
END;
