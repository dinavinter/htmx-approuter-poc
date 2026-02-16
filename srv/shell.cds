@path                : '/'
@requires            : [
    'authenticated-user',
    'system-user'
]
@impl                : './shell.tsx'
@protocol            : 'rest'
@title               : 'Shell Service'
@Core.Description    : 'CDS Shell Service, Consumes destinations and provides a shell for the application'
@Core.LongDescription: 'CDS Shell Service, Consumes destinations and provides a shell for the application'
service Shell {
    @UI: {title: 'Shell'}
    function shell() returns String;
}
