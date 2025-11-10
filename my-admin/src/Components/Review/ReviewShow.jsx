import { DateField, NumberField, Show, SimpleShowLayout, TextField } from 'react-admin';

export const ReviewShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <DateField source="PublicationDate" />
            <TextField source="ReviewTitle" />
            <NumberField source="ReviewRating" />
            <TextField source="ReviewBody" />
            <NumberField source="ReviewLength" />
            <NumberField source="LikeCount" />
            <NumberField source="CommentCount" />
            <NumberField source="ISBN" />
            <NumberField source="UserID" />
        </SimpleShowLayout>
    </Show>
);