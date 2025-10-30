import { gs } from '@servicenow/glide';

export function agentRatingCalculator(current, previous) {
    // Calculate agent rating when survey is completed
    if (current.getValue('state') == 'complete') {
        var incidentNumber = current.getValue('source_id');
        
        if (incidentNumber) {
            // Get the incident record
            var incidentGR = new GlideRecord('incident');
            if (incidentGR.get('number', incidentNumber)) {
                var agentId = incidentGR.getValue('assigned_to');
                
                if (agentId) {
                    // Get survey responses for rating calculation
                    var responseGR = new GlideRecord('asmt_assessment_instance_question');
                    responseGR.addQuery('instance', current.getUniqueId());
                    responseGR.addQuery('question.question_text', 'CONTAINS', 'satisfaction');
                    responseGR.query();
                    
                    var totalRating = 0;
                    var ratingCount = 0;
                    
                    while (responseGR.next()) {
                        var rating = parseInt(responseGR.getValue('value'));
                        if (!isNaN(rating)) {
                            totalRating += rating;
                            ratingCount++;
                        }
                    }
                    
                    if (ratingCount > 0) {
                        var averageRating = totalRating / ratingCount;
                        
                        // Update or create agent rating record
                        var agentRatingGR = new GlideRecord('u_agent_rating');
                        agentRatingGR.addQuery('agent', agentId);
                        agentRatingGR.query();
                        
                        if (agentRatingGR.next()) {
                            // Update existing rating
                            var currentTotal = parseFloat(agentRatingGR.getValue('total_rating')) || 0;
                            var currentCount = parseInt(agentRatingGR.getValue('rating_count')) || 0;
                            
                            var newTotal = currentTotal + averageRating;
                            var newCount = currentCount + 1;
                            var newAverage = newTotal / newCount;
                            
                            agentRatingGR.setValue('total_rating', newTotal);
                            agentRatingGR.setValue('rating_count', newCount);
                            agentRatingGR.setValue('average_rating', newAverage.toFixed(2));
                            agentRatingGR.setValue('last_survey_date', gs.nowDateTime());
                            agentRatingGR.update();
                        } else {
                            // Create new rating record
                            agentRatingGR.initialize();
                            agentRatingGR.setValue('agent', agentId);
                            agentRatingGR.setValue('total_rating', averageRating);
                            agentRatingGR.setValue('rating_count', 1);
                            agentRatingGR.setValue('average_rating', averageRating.toFixed(2));
                            agentRatingGR.setValue('last_survey_date', gs.nowDateTime());
                            agentRatingGR.insert();
                        }
                        
                        gs.addInfoMessage('Agent rating updated based on survey feedback');
                    }
                }
            }
        }
    }
}