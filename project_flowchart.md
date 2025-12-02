graph TD
    Start((Start App)) --> App[App Component<br/>State: Tasks, User, Theme, View]
    App -->|View = 'list'| MainScreen[Main Screen]
    App -->|View = 'add'| AddTask[Add Task Screen]
    App -->|View = 'completed'| Completed[Completed Tasks Screen]
    App -->|View = 'profile'| Profile[Profile Screen]

    subgraph Main_Screen_Logic [Main Screen Logic]
        MainScreen --> Header[Header]
        MainScreen --> DateScroller[Date Scroller]
        MainScreen --> TaskList[Task List]
        MainScreen --> FABs[Floating Action Buttons]
        
        Header -->|Click Title| MonthPicker[Month/Year Picker]
        Header -->|Click Search| SearchMode[Search Mode]
        Header -->|Click Menu| SideMenu[Side Menu]
        
        SideMenu -->|Nav| Profile
        SideMenu -->|Nav| Completed
        SideMenu -->|Settings| WebhookConfig[Webhook URL Config]
        SideMenu -->|Settings| ThemeToggle[Theme Toggle]
        
        FABs -->|Add| AddTask
        FABs -->|AI| AIModal[AI Assistant Modal]
        FABs -->|Share| WebhookSync[Sync Tasks to n8n via Webhook]
        
        AIModal -->|Generate| UpdateTasks[Update App State]
        AddTask -->|Save| UpdateTasks
        AddTask -->|Cancel| MainScreen
    end

    WebhookSync -.->|POST JSON| n8n((n8n Workflow))

    Profile -->|Update| UpdateUser[Update User State]
    Profile -->|Back| MainScreen
    
    Completed -->|Back| MainScreen
    
    UpdateTasks --> App
    UpdateUser --> App
