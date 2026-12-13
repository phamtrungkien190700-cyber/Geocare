[CmdletBinding(DefaultParameterSetName = 'Search')]
param(
    [Parameter(Mandatory, ParameterSetName = 'Search')]
    [ValidateNotNullOrEmpty()]
    [string]$Query,

    [Parameter(Mandatory, ParameterSetName = 'Read')]
    [ValidatePattern('^[a-z0-9][a-z0-9-]*$')]
    [string]$Id,

    [Parameter(ParameterSetName = 'Search')]
    [ValidateRange(1, 100)]
    [int]$Limit = 10
)

$ErrorActionPreference = 'Stop'
$catalog = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'catalog.json') -Raw | ConvertFrom-Json
$gitDir = Join-Path $PSScriptRoot $catalog.gitDirectory
if (!(Test-Path -LiteralPath $gitDir -PathType Container)) {
    throw "AAS catalog is missing from $gitDir"
}

$index = git "--git-dir=$gitDir" show "$($catalog.commit):skills_index.json"
if ($LASTEXITCODE -ne 0) { throw 'Cannot read the pinned AAS discovery index' }
$skills = ($index -join "`n") | ConvertFrom-Json

if ($PSCmdlet.ParameterSetName -eq 'Read') {
    $skill = $skills | Where-Object id -CEQ $Id | Select-Object -First 1
    if (!$skill -or $skill.path -notmatch '^skills/(?:[A-Za-z0-9_.-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*$' -or
        ($skill.path -split '/') -contains '..') {
        throw "Unknown or invalid AAS skill ID: $Id"
    }
    git "--git-dir=$gitDir" show "$($catalog.commit):$($skill.path)/SKILL.md"
    if ($LASTEXITCODE -ne 0) { throw "Cannot read SKILL.md for $Id" }
    return
}

$pattern = [regex]::Escape($Query.Trim())
if (!$pattern) { throw 'Enter a non-empty search term' }
$skills |
    Where-Object { "$($_.id) $($_.name) $($_.description) $($_.category)" -match $pattern } |
    Sort-Object @{ Expression = { $_.id -eq $Query }; Descending = $true },
        @{ Expression = { $_.id -match $pattern }; Descending = $true }, id |
    Select-Object -First $Limit id, category, description, risk, source
