import './App.css';
import { Container, Row, Col } from 'react-bootstrap';
import Regards from './components/Regards';
import Footer from './components/fixedComponents/Footer';
import Header from './components/fixedComponents/Header';
import UsersList from './components/UsersList';
import Counter from './components/Counter';
import Catalog from './components/Catalog';

function App() {
	return (
		<>
			<Header />
			<Container as='main'>
				<Row className='g-4'>
					<Col md={6}>
						<Regards
							userName='Pippo'
							bookList={['Il nome della rosa', 'Novecento']}
						/>
					</Col>
					<Col md={6}>
						<Regards />
					</Col>
				</Row>
				<Row className='mt-2'>
					<Col>
						<UsersList />
					</Col>
				</Row>
				<Row className='g-4 my-2'>
					<Col lg={6}>
						<Counter />
					</Col>
				</Row>

				{/* Nuova riga per visualizzare il catalogo */}
				<Row className='my-4'>
					<Col>
						<Catalog />
					</Col>
				</Row>
			</Container>
			<Footer />
		</>
	);
}

export default App;