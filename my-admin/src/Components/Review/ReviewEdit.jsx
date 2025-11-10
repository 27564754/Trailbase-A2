import { DateInput, Edit, NumberInput, SimpleForm, TextInput } from 'react-admin';

export const ReviewEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <DateInput source="PublicationDate" />
            <TextInput source="ReviewTitle" />
            <NumberInput source="ReviewRating" />
            <TextInput source="ReviewBody" />
            <NumberInput source="ReviewLength" />
            <NumberInput source="LikeCount" />
            <NumberInput source="CommentCount" />
            <NumberInput source="ISBN" />
            <NumberInput source="UserID" />
        </SimpleForm>
    </Edit>
);