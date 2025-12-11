import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {
  MainContainer,
  MainHeading,
  PackagesList,
  ListItem,
  Image,
  Heading,
  Description,
  LoaderContainer,
} from './styledComponents'

class TravelGuide extends Component {
  state = {packagesList: [], isLoading: true}

  componentDidMount() {
    this.getTravelGuidePackages()
  }

  getTravelGuidePackages = async () => {
    const apiUrl = 'https://apis.ccbp.in/tg/packages'
    const options = {
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      const fetchedData = data.packages.map(each => ({
        id: each.id,
        name: each.name,
        imageUrl: each.image_url,
        description: each.description,
      }))

      this.setState({
        packagesList: fetchedData,
        isLoading: false,
      })
    }
  }

  render() {
    const {packagesList, isLoading} = this.state
    return (
      <MainContainer>
        <MainHeading>Travel Guide</MainHeading>
        {isLoading ? (
          <LoaderContainer data-testid="loader">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </LoaderContainer>
        ) : (
          <PackagesList>
            {packagesList.map(each => (
              <ListItem key={each.id}>
                <Image src={each.imageUrl} alt={each.name} />
                <Heading>{each.name}</Heading>
                <Description>{each.description}</Description>
              </ListItem>
            ))}
          </PackagesList>
        )}
      </MainContainer>
    )
  }
}

export default TravelGuide
