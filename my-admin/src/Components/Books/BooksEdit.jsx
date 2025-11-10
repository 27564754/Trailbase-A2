import { DateInput, Edit, NumberInput, SimpleForm, TextInput } from 'react-admin';

export const BookEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="BookTitle" />
            <NumberInput source="NumberOfPages" />
            <NumberInput source="BookProgress" />
            <NumberInput source="AverageRating" />
            <DateInput source="PublicationDate" />
            <TextInput source="BookEdition" />
            <TextInput source="BookLanguage" />
            <TextInput source="CoverImage" />
        </SimpleForm>
    </Edit>
);