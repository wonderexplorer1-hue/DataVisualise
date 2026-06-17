import { Cancel, CancelOutlined, Check, Clear, DeleteForever, Preview, Remove } from "@mui/icons-material"
import { Box, Button, ButtonGroup, Card, Stack, Tooltip } from "@mui/material"
import { useState } from "react"

type State = {
    submitted: boolean,
    showLines: boolean,
    columnSelected: number,
    linesToRemove: number[]
}

const Uploading = () => {
    const [fileText, setFileText] = useState<string | any>()
    const [lines, setLines] = useState<string[]>([])
    const [fileInfo, setFileInfo] = useState<any>()
    const [state, updateState] = useState<State>({
        submitted: false, 
        showLines: false,
        columnSelected: -1,
        linesToRemove: []
    })

    const upLoaded  = (data: any) => {
        const reader = new FileReader()
        const file = data.target.files[0]

        if (file) setFileInfo(file)

        reader.onload = async () => { 
            const text = (reader.result)
            setFileText(text)
        };

        reader.readAsArrayBuffer(file)
    }

    const onSubmit = () => {
        let lines: string[]

        // check file size first

        if (fileText && typeof(fileText) === 'string') {
            lines = fileText.split('\n')
            setLines(lines)
            setFileText(null)
            updateState({...state, submitted: true, showLines: true})
        }
    }

    const onRemove = (lineIndex: number) => {
        if (state.columnSelected === lineIndex) {
            updateState(prev => ({ ...prev, columnSelected: -1, linesToRemove: [...prev.linesToRemove, lineIndex]}))
        } else {
            updateState(prev => ({ ...prev, linesToRemove: [...prev.linesToRemove, lineIndex]}))
        }

        // setLines((prev) => (prev.filter((l:string) => (l !== line))))
    }
    const onCancel = (lineIndex: number) => {
        updateState(prev => ({ ...prev, linesToRemove: prev.linesToRemove.filter(ind => ind !== lineIndex)}))
        
    }

    const selectColumn = (index: number) => {
        onCancel(index)
        updateState((prev) => ({ ...prev, columnSelected: index }))
    }

    const completeUpload = () => {
        setLines((prev) => (prev.filter((_, index) => (!state.linesToRemove.includes(index)))))
    }

    return (
        <Box 
            width={'100%'} 
            alignItems="center" 
            display="flex" 
            flexDirection={'column'}
        >
            <Stack 
                direction={{sm: 'column'}} 
                justifyContent={'center'}
                alignItems={'left'}
                spacing={2}
                sx={{ mt: 0, mb:2, width: '50%' }}
            >
                <h1>Upload a CSV File</h1>
                <input
                    type={'file'}
                    accept=".csv"
                    onChange={upLoaded}
                    disabled={state.submitted}
                />
                <Button 
                    variant="outlined"
                    fullWidth={false}
                    sx={{ px: 4, py: 1, fontSize: '1.3em' }}
                    onClick={onSubmit}
                    disabled={state.submitted}
                >
                    Submit
                </Button>
            </Stack>

            {state.showLines && (
                <>
                    <Stack 
                        justifyContent={'space-between'} 
                        direction={'row'} 
                        width={'100%'}
                    >
                        <h2 style={{ lineHeight: 0 }}>Select Column Titles</h2>
                        <ButtonGroup variant="outlined" aria-label="outlined button group">
                            <Button color='secondary'>Customize</Button>
                            <Button color='success' disabled={state.columnSelected === -1}>
                                Next
                            </Button>
                        </ButtonGroup>
                    </Stack>
                    
                    {lines.map((line: string, index:number) => (
                        <Stack 
                            direction={'row'}
                            justifyContent={'stretch'}
                            alignItems={'stretch'}
                            width={'100%'}
                            spacing={2}
                            sx={{ my: 2 }}
                            key={index}
                        > 
                            <Card sx={{ 
                                flex: 1, 
                                p:2, 
                                backgroundColor: state.columnSelected === index ? 'green':
                                    state.linesToRemove.includes(index) ? 'red' : '',
                                color: state.columnSelected === index ? 'white': 'black',
                            }} >
                                {line}
                            </Card>
                            <Tooltip title="Set As Column Titles">
                                <Button 
                                    variant="contained" 
                                    color="success"
                                    onClick={() => selectColumn(index)}
                                >
                                    <Check />
                                </Button>
                            </Tooltip>
                            {state.linesToRemove.includes(index) ? (
                                <Tooltip title="Cancel">
                                    <Button     
                                        variant="contained" 
                                        color="secondary" 
                                        onClick={() => onCancel(index)}>

                                        <Clear />
                                    </Button>
                            </Tooltip>
                            ) : (
                                <Tooltip title="Remove Permanantly">
                                    <Button     
                                        variant="contained" 
                                        color="error" 
                                        onClick={() => onRemove(index)}>

                                        <DeleteForever />
                                    </Button>
                                </Tooltip>
                            )}
                        </Stack>
                    ))}
                </>
            )}
        </Box>
    )
}

export default Uploading