import { Container, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

export default function CookingTips() {
    const navigate = useNavigate();
    return (
        <Container className="mt-3">
            <h1>Cooking Tips</h1>
            <ol>
                <li>Always taste as you go</li>
                <li>Let meat rest before slicing</li>
            </ol>
            <Button onClick={() => {
                navigate('/');
            }}>
                Back to Recipes
            </Button>
        </Container>
    )
}