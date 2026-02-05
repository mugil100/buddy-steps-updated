import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import './LessonExperience.css';

class LessonExperience extends Component {
    constructor(props) {
        super(props);
        this.state = {
            guardianName: '',
            relationship: 'Parent',
            observations: '',
            rating: 5,
            suggestions: '',
            submitted: false
        };
    }

    componentDidMount() {
        console.log("LessonExperience component mounted.");
    }

    handleInputChange = (event) => {
        const { name, value } = event.target;
        this.setState({ [name]: value });
    }

    handleSubmit = (event) => {
        event.preventDefault();
        const { guardianName, relationship, observations, rating, suggestions } = this.state;

        // Simulating storage
        const feedbackData = {
            id: Date.now(),
            guardianName,
            relationship,
            observations,
            rating,
            suggestions,
            date: new Date().toLocaleDateString()
        };

        const existingFeedback = JSON.parse(localStorage.getItem('userFeedback')) || [];
        localStorage.setItem('userFeedback', JSON.stringify([...existingFeedback, feedbackData]));

        this.setState({ submitted: true });

        // Auto-reset after a delay for user experience
        setTimeout(() => {
            this.setState({
                guardianName: '',
                relationship: 'Parent',
                observations: '',
                rating: 5,
                suggestions: '',
                submitted: false
            });
        }, 3000);
    }

    render() {
        return (
            <div className="feedback-container">
                <h1>✨ Lesson Experience Summary ✨</h1>
                <p>We value your thoughts!</p>

                {this.state.submitted ? (
                    <div className="success-message">
                        🎉 Thank you for your feedback! You are awesome! 🌟
                    </div>
                ) : (
                    <form className="feedback-form" onSubmit={this.handleSubmit}>
                        <div className="form-group">
                            <label>Guardian Name:</label>
                            <input
                                type="text"
                                name="guardianName"
                                value={this.state.guardianName}
                                onChange={this.handleInputChange}
                                required
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="form-group">
                            <label>Relationship to Child:</label>
                            <select name="relationship" value={this.state.relationship} onChange={this.handleInputChange}>
                                <option value="Parent">Parent</option>
                                <option value="Teacher">Teacher</option>
                                <option value="Caregiver">Caregiver</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Feedback or Observations:</label>
                            <textarea
                                name="observations"
                                value={this.state.observations}
                                onChange={this.handleInputChange}
                                required
                                placeholder="What did you observe today?"
                            />
                        </div>

                        <div className="form-group">
                            <label>Overall Experience Rating:</label>
                            <select name="rating" value={this.state.rating} onChange={this.handleInputChange}>
                                <option value="5">⭐⭐⭐⭐⭐ (Excellent)</option>
                                <option value="4">⭐⭐⭐⭐ (Great)</option>
                                <option value="3">⭐⭐⭐ (Good)</option>
                                <option value="2">⭐⭐ (Fair)</option>
                                <option value="1">⭐ (Needs Improvement)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Additional Suggestions (Optional):</label>
                            <textarea
                                name="suggestions"
                                value={this.state.suggestions}
                                onChange={this.handleInputChange}
                                placeholder="Any ideas to improve?"
                            />
                        </div>

                        <button type="submit" className="btn-submit">Submit Feedback 🚀</button>
                    </form>
                )}

                <Link to="/" className="back-link">⬅ Back to Home</Link>
            </div>
        );
    }
}

export default LessonExperience;
