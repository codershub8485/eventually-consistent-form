# Eventually Consistent Form

This app demonstrates handling eventual consistency in UI when API responses
may fail, retry, or be delayed.

## State Transitions

idle → pending → success  
idle → pending → failed  

The UI immediately moves to "pending" after submission.

## Retry Logic

- Retries only on temporary failures (503)
- Maximum 3 retries
- 2-second delay between retries
- Stops retrying on success or after max retries

## Duplicate Prevention

- Submit button is disabled while pending
- Each submission has a unique requestId
- Same requestId is reused across retries
- Ensures no duplicate records even with retries

## UX Guarantees

- User input is preserved
- Clear visual status shown at all times
- No duplicate submissions possible
