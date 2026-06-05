import {
  FailureViewContainer,
  FailureImage,
  FailureHeading,
  FailureDescription,
  RetryButton,
} from './styledComponents'

const FailureView = props => {
  const {isDarkMode, onRetry, imageUrl, altText, heading, description} = props

  return (
    <FailureViewContainer>
      <FailureImage src={imageUrl} alt={altText} />
      <FailureHeading isDarkMode={isDarkMode}>{heading}</FailureHeading>
      <FailureDescription>{description}</FailureDescription>

      <RetryButton type="button" onClick={onRetry}>
        Retry
      </RetryButton>
    </FailureViewContainer>
  )
}

export default FailureView
