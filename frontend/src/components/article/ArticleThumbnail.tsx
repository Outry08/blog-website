import styled from "styled-components";

const thumbnailStyles = `
	display: block;
	height: 100%;
	width: auto;
	max-width: 100%;
	margin: auto;
	border-radius: 1rem;
`;

export const ArticleThumbnail = styled.img`
	${thumbnailStyles}
`;

const PlaceholderDiv = styled.div`
	${thumbnailStyles}
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: 5rem;
`;

export const PlaceholderThumbnail: React.FC = () => {
	return <PlaceholderDiv className="placeholder">
		?
	</PlaceholderDiv>;
};
