import ContentLoader from "react-content-loader"

const PerProductSkeleton = () => {
  return (
    <ContentLoader viewBox="0 0 705 340" backgroundColor="#ccc">
        <rect x="0" y="0" rx="10" ry="10" width="38" height="38" />
        <rect x="77" y="5" rx="3" ry="3" width="250" height="30" />
        <rect x="560" y="0" rx="29" ry="29" width="143" height="43" />
        <rect x="0" y="75" rx="18" ry="18" width="323" height="248" />
        <rect x="0" y="75" rx="18" ry="18" width="323" height="248" />
        <rect x="372" y="82" rx="3" ry="3" width="197" height="13" />
        <rect x="372" y="132" rx="3" ry="3" width="197" height="13" />
        <rect x="372" y="183" rx="3" ry="3" width="197" height="10" />
        <rect x="372" y="199" rx="3" ry="3" width="98" height="10" />
    </ContentLoader>
  )
}

export default PerProductSkeleton