import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';

export default function RecipeHome() {
    const navigate = useNavigate();
    return (
        <>
            <Container className="mt-3">
                <h1>Welcome to My Recipe Book</h1>
                <p>Discover delicious recipes and improve your cooking skills.</p>
                <p>Let's make your kitchen the best place in your home!</p>
                <Button onClick={() => {
                    navigate('./tips');
                }}>View Cooking Tips</Button>
            </Container>
        </>
    )
}