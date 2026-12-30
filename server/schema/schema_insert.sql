-- npx wrangler d1 execute blog-db --local --file=./schema/schema_insert.sql
-- npx wrangler d1 execute preview-blog-db --remote --file=./schema/schema_insert.sql

DELETE FROM ArticleContents;
DELETE FROM ContentCells;
DELETE FROM Contents;
DELETE FROM ContentTypes;
DELETE FROM Articles;
DELETE FROM ArticleTypes;
DELETE FROM Topics;
DELETE FROM Users;

INSERT INTO Users
	(name, email)
VALUES
	("Ryan", "sample@gmail.com");

INSERT INTO Topics
	(name)
VALUES
	("Danganronpa"),
	("Iron Lung"),
	("Halo");

INSERT INTO ArticleTypes
	(name, tagColor)
VALUES
	("ranking", "yellow"),
	("comparison", "blue"),
	("review", "red"),
	("opinion", "green"),
	("analysis", "grey");

INSERT INTO Articles
	(imageURL, topicID, typeID, headline, datePublished, authorID)
VALUES
	("tempArticleThumb1.jpg", 1, 2, "Comparing All Aspects of The Main Danganronpa Games", "10/03/2026", 1),
	("tempArticleThumb2.jpg", 2, 3, "A Review of Markiplier's 'Iron Lung'", NULL, 1),
	("tempArticleThumb3.jpg", 3, 1, "Ranking All The Mainline Halo Games", "10/05/2026", 1);

INSERT INTO ContentTypes
	(name)
VALUES
	("Header"),
	("Paragraph"),
	("Image"),
	("Paragraph + Side Image");

INSERT INTO Contents
	(typeID)
VALUES
	(1),
	(2);

INSERT INTO ContentCells
	(contentID, cellIndex, cellType, val1)
VALUES
	(2, 0, "header", "HALO HEADER"),
	(1, 0, "text", "Halo is a game.");

INSERT INTO ArticleContents
	(articleID, contentID, contentIndex)
VALUES
	(3, 1, 1),
	(3, 2, 0)
