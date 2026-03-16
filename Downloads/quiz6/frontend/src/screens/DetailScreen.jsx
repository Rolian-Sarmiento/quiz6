import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Row, Col, Image, ListGroup, Card, Alert, Button } from 'react-bootstrap'; 
// We leave the import here so it doesn't break, even if we don't render it right now
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js'; 
import { dummyServices } from '../dummydata';

const DetailScreen = () => {
    const { id } = useParams();
    const service = dummyServices.find(s => s._id === id);
    const [paymentSuccess, setPaymentSuccess] = useState(false); 

    if (!service) return <h2>Service not found</h2>;

    const createOrderHandler = (data, actions) => {
        return actions.order.create({
            purchase_units: [
                {
                    amount: {
                        value: service.price.toString(),
                    },
                    description: service.service_name, 
                    payee: {
                        email_address: service.seller_email
                    }
                },
            ],
        });
    };

    const onApproveHandler = (data, actions) => {
        return actions.order.capture().then((details) => {
            console.log('Transaction completed by', details.payer.name.given_name);
            console.log('Transaction ID:', details.id);
            setPaymentSuccess(true);
        });
    };

    return (
        <div>
            <Link className="btn btn-light my-3" to="/">
                Go Back
            </Link>
            
            {paymentSuccess && (
                <Alert variant="success">
                    Payment successful! Your service has been booked.
                </Alert>
            )}

            <Row>
                <Col md={6}>
                    <Image src={service.sample_image} alt={service.service_name} fluid />
                </Col>
                <Col md={3}>
                    <ListGroup variant="flush">
                        <ListGroup.Item>
                            <h3>{service.service_name}</h3>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <strong>Expert:</strong> {service.name_of_the_expert}
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <strong>Rating:</strong> {service.rating} / 5
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <strong>Description:</strong> {service.description}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>
                <Col md={3}>
                    <Card>
                        <ListGroup variant="flush">
                            <ListGroup.Item>
                                <Row>
                                    <Col>Price:</Col>
                                    <Col>
                                        <strong>${service.price}</strong>
                                    </Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Duration:</Col>
                                    <Col>{service.duration_of_service}</Col>
                                </Row>
                            </ListGroup.Item>
                            
                            {/* --- PAYPAL BYPASS IMPLEMENTED HERE --- */}
                            <ListGroup.Item className="d-flex justify-content-center pt-3">
                                {/* Temporarily disabled the broken PayPal package 
                                <PayPalScriptProvider 
                                    options={{ 
                                        "client-id": "YOUR_PLATFORM_CLIENT_ID", 
                                        currency: "USD" 
                                    }}
                                >
                                    <PayPalButtons 
                                        style={{ layout: "vertical", width: "100%" }}
                                        createOrder={createOrderHandler}
                                        onApprove={onApproveHandler}
                                    />
                                </PayPalScriptProvider>
                                */}
                                
                                {/* Dummy button so you can see your UI */}
                                <Button variant="success" className="w-100 rounded-0" disabled>
                                    Pay with PayPal (Disabled for Test)
                                </Button>
                            </ListGroup.Item>
                            {/* --- END BYPASS --- */}
                            
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DetailScreen;