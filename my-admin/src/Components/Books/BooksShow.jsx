import { DateField, NumberField, Show, SimpleShowLayout, TextField } from 'react-admin';

export const BookShow = () => (
    <Show>
        <SimpleShowLayout>
            
            <TextField source="BookTitle" />
            <NumberField source="NumberOfPages" />
            <NumberField source="BookProgress" />
            <NumberField source="AverageRating" />
            <DateField source="PublicationDate" />
            <TextField source="BookEdition" />
            <TextField source="BookLanguage" />
            <TextField source="CoverImage" />
        </SimpleShowLayout>
    </Show>
);