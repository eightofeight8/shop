import ContentLoader from "react-content-loader"

const UserSkeleton = () => {
    return (
        <ContentLoader viewBox="0 0 185 350" backgroundColor="#ccc">
            {/* Only SVG shapes */}
            <circle cx="45" cy="45" r="45" />
            <rect x="0" y="118" rx="3" ry="3" width="159" height="16" />
            <rect x="0" y="143" rx="3" ry="3" width="110" height="10" />
            <rect x="0" y="209" rx="3" ry="3" width="100" height="12" />
            <rect x="0" y="267" rx="3" ry="3" width="100" height="12" />
            <rect x="0" y="324" rx="3" ry="3" width="100" height="12" />
        </ContentLoader>
    )
}

export default UserSkeleton